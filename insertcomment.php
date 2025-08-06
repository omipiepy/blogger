<?php
header("Access-Control-Allow-Origin: *");
header("Access-Control-Allow-Headers: Content-Type");
header("Content-Type: application/json");

include "db.php"; // your db connection

if ($_SERVER["REQUEST_METHOD"] === "POST") {
    $post_id = $_POST["post_id"] ?? null;
    $user_id = $_POST["user_id"] ?? null;
    $comment = $_POST["comment"] ?? "";

    if (!$post_id || !$user_id || empty($comment)) {
        echo json_encode(["success" => false, "error" => "Missing required fields"]);
        exit;
    }

    // Fetch username for the given user_id
    $sql = "SELECT username FROM users WHERE id = ?";
    $stmt = $conn->prepare($sql);
    $stmt->bind_param("i", $user_id);
    $stmt->execute();
    $result = $stmt->get_result();

    $user_name = null;
    if ($row = $result->fetch_assoc()) {
        $user_name = $row["username"];
    } else {
        // user_id not found in users table
        echo json_encode(["success" => false, "error" => "Invalid user ID"]);
        exit;
    }
    $stmt->close();

    // Insert comment with post_id, user_name, comment
    $stmt = $conn->prepare("INSERT INTO comments (post_id, user_name, comment) VALUES (?, ?, ?)");
    $stmt->bind_param("iss", $post_id, $user_name, $comment);

    if ($stmt->execute()) {
        echo json_encode(["success" => true]);
    } else {
        echo json_encode(["success" => false, "error" => "Failed to insert comment"]);
    }

    $stmt->close();
    $conn->close();
}
?>
