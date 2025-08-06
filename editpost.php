<?php
header("Access-Control-Allow-Origin: *");
header("Access-Control-Allow-Headers: Content-Type");
header("Access-Control-Allow-Methods: POST");
header("Content-Type: application/json");

session_start();
include "db.php";

// Allow only POST method
if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    http_response_code(405);
    echo json_encode(["success" => false, "error" => "Only POST method allowed"]);
    exit;
}

// Get POST data
$post_id = $_POST['post_id'] ?? null;
$title = $_POST['title'] ?? '';
$content = $_POST['content'] ?? '';
$category_id = $_POST['category'] ?? '';
$author_id = intval($_POST['author_id'] ?? 0);
$image = $_FILES['image'] ?? null;

// Validate required fields
if (empty($post_id) && empty($title) && empty($content) && empty($category_id) || $author_id <= 0) {
    http_response_code(400);
    echo json_encode(["success" => false, "error" => "Missing or invalid required fields"]);
    exit;
}

$filename = null;

// Handle image upload if provided
if ($image && $image['error'] === UPLOAD_ERR_OK) {
    $ext = strtolower(pathinfo($image['name'], PATHINFO_EXTENSION));
    $allowed_ext = ['jpg', 'jpeg', 'png', 'gif'];

    if (!in_array($ext, $allowed_ext)) {
        http_response_code(400);
        echo json_encode(["success" => false, "error" => "Invalid image type"]);
        exit;
    }

    $filename = uniqid('img_', true) . '.' . $ext;
    $destination = __DIR__ . "/image/" . $filename;

    if (!move_uploaded_file($image['tmp_name'], $destination)) {
        http_response_code(500);
        echo json_encode(["success" => false, "error" => "Failed to upload image"]);
        exit;
    }
}

try {
    if ($filename) {
        $stmt = $conn->prepare("UPDATE posts SET title=?, content=?, image=?, category_id=?, author_id=? WHERE id=?");
        $stmt->bind_param("sssiii", $title, $content, $filename, $category_id, $author_id, $post_id);
    } else {
        $stmt = $conn->prepare("UPDATE posts SET title=?, content=?, category_id=?, author_id=? WHERE id=?");
        $stmt->bind_param("ssiii", $title, $content, $category_id, $author_id, $post_id);
    }

    $stmt->execute();

    echo json_encode(["success" => true, "message" => "Post updated successfully"]);
} catch (Exception $e) {
    http_response_code(500);
    echo json_encode(["success" => false, "error" => $e->getMessage()]);
}

if (isset($stmt)) $stmt->close();
$conn->close();
?>
