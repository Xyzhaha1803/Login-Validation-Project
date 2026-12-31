<?php
$username = $_POST['username'] ?? "";
$password = $_POST['password'] ?? "";

if ($username === 'user' && $password === 'bestpassword') {
    header(Location: congrats.jpg);
    exit();
}

?>