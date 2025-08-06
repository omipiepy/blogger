<?php
header("Access-Control-Allow-Origin: *");
header("Content-Type: application/json");
include "db.php";

$post_id = $_GET['post_id'] ?? '';

if (!$post_id) {
    echo json_encode(['success' => false, 'message' => 'No post ID']);
    exit;
}

$sql = "SELECT * FROM posts WHERE id = ?";
$stmt = $conn->prepare($sql);
$stmt->bind_param("i", $post_id);
$stmt->execute();
$result = $stmt->get_result();

if ($row = $result->fetch_assoc()) {
    echo json_encode(['success' => true, 'post' => $row]);
} else {
    echo json_encode(['success' => false, 'message' => 'Post not found']);
}

$stmt->close();
$conn->close();
?>  