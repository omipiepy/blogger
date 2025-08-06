<?php
header("Access-Control-Allow-Origin: *");
header("Access-Control-Allow-Headers: Content-Type");
header("Content-Type: application/json");

session_start();
include "db.php"; // Include your database connection

if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    http_response_code(405);
    echo json_encode(["success" => false, "error" => "Only POST allowed"]);
    exit;
}


// Check required fields
$title = $_POST['title'] ?? '';
$content = $_POST['content'] ?? '';
$category_id = $_POST['category'] ?? '';
$image = $_FILES['image'] ?? null;
$author_id = intval($_POST['author_id'] ?? 0);
if ($author_id <= 0) {
    http_response_code(400);
    echo json_encode(["success" => false, "error" => "Invalid author_id"]);
    exit;
}


// Validate required fields
if (empty($title) && empty($content) && empty($category_id)) {
    http_response_code(400);
    echo json_encode(["success" => false, "error" => "Missing required fields"]);
    exit;
}

// Image upload handling
$filename = null;
if ($image && $image['error'] === UPLOAD_ERR_OK) {
    $ext = strtolower(pathinfo($image['name'], PATHINFO_EXTENSION));
    if (!in_array($ext, ['jpg', 'jpeg', 'png', 'gif'])) {
        http_response_code(400);
        echo json_encode(["success" => false, "error" => "Invalid image type"]);
        exit;
    }
    $filename = uniqid('img_', true) . '.' . $ext; // img_64f3a1234bcd1.12345678.png
    $destination = __DIR__ . "/image/" . $filename; // Ensure the directory exists
    if (!move_uploaded_file($image['tmp_name'], $destination)) {
        http_response_code(500);
        echo json_encode(["success" => false, "error" => "Failed to save image"]);
        exit;
    }
}

try {

    $stmt = $conn->prepare("INSERT INTO posts (title, content, image, category_id, author_id) VALUES (?, ?, ?, ?, ?)");
    $stmt->bind_param("sssii", $title, $content, $filename, $category_id, $author_id);
    $stmt->execute();

    echo json_encode([
        "success" => true,
        "post_id" => $conn->insert_id  // will return 0 if no AUTO_INCREMENT
    ]);
} catch (Exception $e) {
    http_response_code(500);
    echo json_encode(["success" => false, "error" => $e->getMessage()]);
}

$stmt->close();
$conn->close();
?>
