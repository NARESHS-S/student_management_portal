<?php
include "db.php";

$search = $_GET['search'];

$stmt = $conn->prepare("SELECT * FROM student_details 
WHERE name=? OR register_number=?");

$stmt->bind_param("ss",$search,$search);
$stmt->execute();
$student = $stmt->get_result()->fetch_assoc();

if(!$student){
    echo json_encode(["status"=>"not_found"]);
    exit;
}

$res = $conn->query("SELECT * FROM results 
WHERE register_number='".$student['register_number']."'");

$data = [];
$total = 0;
$count = 0;

while($row = $res->fetch_assoc()){
    $data[] = $row;
    $total += $row['sgpa'];
    $count++;
}

$cgpa = $count>0 ? $total/$count : 0;

echo json_encode([
    "status"=>"success",
    "student"=>$student,
    "results"=>$data,
    "cgpa"=>round($cgpa,2)
]);
?>