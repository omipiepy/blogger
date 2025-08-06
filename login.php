<?php
header("Access-Control-Allow-Origin: *");
header("Access-Control-Allow-Headers: Content-Type");
header("Content-Type: application/json");
header("Access-Control-Allow-Methods: POST");

include "db.php";
session_start();

if ($_SERVER["REQUEST_METHOD"] == "POST") {
    // Get form data (from FormData, not JSON)
    $email = $_POST['email'] ?? '';
    $password = $_POST['password'] ?? '';

    // Basic sanitization
    $email = mysqli_real_escape_string($conn, $email);
    $password = mysqli_real_escape_string($conn, $password);

    // Query by email only
    $sql = "SELECT * FROM users WHERE email='$email'";
    $result = mysqli_query($conn, $sql);

    if ($row = mysqli_fetch_assoc($result)) {
        // Check password in PHP (plain text check)
        if ($password === $row['password']) {
            // Set session variables
            $_SESSION['user_id'] = $row['id'];
            $_SESSION['user_role'] = $row['role'];
            $_SESSION['email'] = $row['email'];
            $_SESSION['username'] = $row['username'];
            $_SESSION['authenticated'] = true;

            echo json_encode([
                'success' => true,
                'message' => 'Login successful',
                'user_id' => $row['id'],
                'username' => $row['username'],
                'email' => $row['email'],
                'role' => $row['role']
            ]);
            exit;
        } else {
            echo json_encode([
                'success' => false,
                'message' => 'Invalid email or password'
            ]);
            exit;
        }
    } else {
        echo json_encode([
            'success' => false,
            'message' => 'Invalid email or password'
        ]);
        exit;
    }
} else {
    echo json_encode([
        'success' => false,
        'message' => 'Only POST method allowed'
    ]);
    exit;
}
?>
