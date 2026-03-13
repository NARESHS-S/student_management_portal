<?php
include "db.php";

$data = json_decode(file_get_contents("php://input"), true);

$name = $data['name'];
$address = $data['address'];
$phone = $data['phone'];
$stream = $data['stream'];
$joining = $data['joining_year'];
$passing = $data['passing_year'];

$result = $conn->query("SELECT register_number FROM student_details ORDER BY id DESC LIMIT 1");

if($result->num_rows > 0){
    $row = $result->fetch_assoc();
    $last = $row['register_number'];
    $num = substr($last, -3);
    $num++;
    $reg = "7376231EC" . str_pad($num,3,"0",STR_PAD_LEFT);
}else{
    $reg = "7376231EC101";
}

$stmt = $conn->prepare("INSERT INTO student_details 
(register_number,name,address,phone,stream,joining_year,passing_year)
VALUES (?,?,?,?,?,?,?)");

$stmt->bind_param("sssssss",$reg,$name,$address,$phone,$stream,$joining,$passing);
$stmt->execute();

echo json_encode([
    "status"=>"success",
    "register_number"=>$reg
]);
?>