<?php
header("Access-Control-Allow-Origin: *");
header("Access-Control-Allow-Headers: Content-Type");
header("Access-Control-Allow-Methods: POST");
header("Content-Type: application/json");

session_start();
include "db.php";

if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    http_response_code(405);
    echo json_encode(["success" => false, "error" => "Only POST method allowed"]);
    exit();
}

$data = json_decode(file_get_contents("php://input"), true);
$category = $data['category'] ?? '';

if (empty($category)) {
    http_response_code(400);
    echo json_encode(["success" => false, "error" => "Category name is required"]);
    exit();
}

$sql = "INSERT INTO categories (name) VALUES (?)";
$stmt = $conn->prepare($sql);
$stmt->bind_param("s", $category);

if ($stmt->execute()) {
    echo json_encode(["success" => true, "message" => "Category added successfully"]);
} else {
    http_response_code(500);
    echo json_encode(["success" => false, "error" => $conn->error]);
}

$stmt->close();
$conn->close();
?>
