<?php
header('Content-Type: application/json');
require_once __DIR__ . '/db.php';

$action = $_GET['action'] ?? '';
$input = json_decode(file_get_contents('php://input'), true) ?? $_POST;

if ($action === 'login') {
    $stmt = $pdo->prepare("SELECT * FROM users WHERE email = ? LIMIT 1");
    $stmt->execute([trim($input['email'] ?? '')]);
    $user = $stmt->fetch();
    if ($user && password_verify($input['password'] ?? '', $user['password'])) {
        session_regenerate_id(true);
        $_SESSION['user'] = $user;
        unset($user['password']);
        echo json_encode(['status' => 'success', 'user' => $user]);
    } else {
        http_response_code(401);
        echo json_encode(['status' => 'error', 'message' => 'Invalid email or password']);
    }
    exit;
}

if ($action === 'menu') {
    $rows = $pdo->query("SELECT m.*, c.category_name FROM menu_items m JOIN categories c ON m.category_id = c.category_id")->fetchAll();
    echo json_encode(['status' => 'success', 'items' => $rows]);
    exit;
}

if ($action === 'order') {
    $stmt = $pdo->prepare("INSERT INTO orders (customer_id, order_type, delivery_address, total_amount, payment_method) VALUES (?, ?, ?, ?, ?)");
    $stmt->execute([
        (int)$input['customer_id'],
        $input['order_type'] ?? 'delivery',
        trim($input['delivery_address'] ?? ''),
        (float)$input['total_amount'],
        $input['payment_method'] ?? 'Cash on Delivery'
    ]);
    echo json_encode(['status' => 'success', 'order_id' => $pdo->lastInsertId()]);
    exit;
}
?>
