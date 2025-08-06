<?php
header("Access-Control-Allow-Origin: *");
header("Content-Type: application/json");

include "db.php";

$sql = "SELECT p.id, p.title, p.content, p.image, p.author_id, p.category_id, c.name as category_name, u.username as author_name
        FROM posts p
        LEFT JOIN categories c ON p.category_id = c.id
        LEFT JOIN users u ON p.author_id = u.id
        ORDER BY p.created_at DESC";

$result = $conn->query($sql);
$posts = [];

while ($row = $result->fetch_assoc()) {
    $post_id = $row['id'];
    
    // Fetch comments for this post with username
    $commentSql = "SELECT cm.id, cm.comment, cm.user_name, u.username as user_name
                   FROM comments cm
                   JOIN users u ON cm.user_name= username
                   WHERE cm.post_id = ?
                   ORDER BY cm.created_at ASC";

    $stmt = $conn->prepare($commentSql);
    $stmt->bind_param("i", $post_id);
    $stmt->execute();
    $commentsResult = $stmt->get_result();

    $comments = [];
    while ($c = $commentsResult->fetch_assoc()) {
        $comments[] = $c;
    }
    $stmt->close();

    $posts[] = [
        "id" => $post_id,
        "title" => $row['title'],
        "content" => $row['content'],
        "image" => $row['image'],
        "category_id" => $row['category_id'],
        "category_name" => $row['category_name'],
        "author_id" => $row['author_id'],
        "author_name" => $row['author_name'],
        "comments" => $comments
    ];
}

echo json_encode(["success" => true, "posts" => $posts]);
$conn->close();
?>