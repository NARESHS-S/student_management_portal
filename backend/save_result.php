<?php
include "db.php";

$data = json_decode(file_get_contents("php://input"), true);

function gradePoint($g){
    switch($g){
        case "O": return 10;
        case "A+": return 9;
        case "A": return 8;
        case "B+": return 7;
        case "B": return 6;
        case "C": return 5;
        case "F": return 0;
        default: return 0;
    }
}

$reg = $data['register_number'];
$sem = $data['semester'];

$total = 0;
for($i=1;$i<=6;$i++){
    $total += gradePoint($data["sub$i"]);
}

$sgpa = $total / 6;

$stmt = $conn->prepare("INSERT INTO results
(register_number,semester,sub1,sub2,sub3,sub4,sub5,sub6,sgpa)
VALUES (?,?,?,?,?,?,?,?,?)");

$stmt->bind_param("sissssssd",
$reg,$sem,
$data['sub1'],$data['sub2'],$data['sub3'],
$data['sub4'],$data['sub5'],$data['sub6'],$sgpa);

$stmt->execute();

echo json_encode([
    "status"=>"success",
    "sgpa"=>$sgpa
]);
?>