<?php
$server = "localhost";
$user = "root";
$pass = "";
$database = "blogpostdb";

$conn = new mysqli($server, $user, $pass, $database);
if ($conn->connect_error) {
    die("Connection failed: " . $conn->connect_error);
}
?>
