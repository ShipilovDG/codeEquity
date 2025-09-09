<?php
header('Content-Type: application/json; charset=utf-8');
header('Accept: application/json');

// Проверяем, что запрос POST
if ($_SERVER['REQUEST_METHOD'] !== 'POST') {
    http_response_code(405);
    echo json_encode(['error' => 'Method not allowed']);
    exit;
}

// Получаем данные из формы
$name = trim($_POST['name'] ?? '');
$phone = trim($_POST['phone'] ?? '');
$idea = trim($_POST['idea'] ?? '');
$clients = isset($_POST['clients']) ? 'Да' : 'Нет';

// Валидация данных
$errors = [];

if (empty($name)) {
    $errors[] = 'Имя обязательно для заполнения';
}

if (empty($phone)) {
    $errors[] = 'Телефон обязателен для заполнения';
} elseif (!preg_match('/^[\+]?[0-9\s\-\(\)]{10,}$/', $phone)) {
    $errors[] = 'Некорректный формат телефона';
}

if (empty($idea)) {
    $errors[] = 'Описание идеи обязательно для заполнения';
}

if (!empty($errors)) {
    http_response_code(400);
    echo json_encode(['error' => 'Validation failed', 'details' => $errors]);
    exit;
}

// Настройки базы данных
$host = 'localhost';
$dbname = 'u3109049_default';
$username = 'u3109049';
$password = 'eKrk5vb72BXtEfE0';

try {
    // Подключение к базе данных
    $pdo = new PDO("mysql:host=$host;dbname=$dbname;charset=utf8mb4", $username, $password);
    $pdo->setAttribute(PDO::ATTR_ERRMODE, PDO::ERRMODE_EXCEPTION);
    
    // Создаем таблицу, если она не существует
    $createTable = "
        CREATE TABLE IF NOT EXISTS applications (
            id INT AUTO_INCREMENT PRIMARY KEY,
            name VARCHAR(255) NOT NULL,
            phone VARCHAR(50) NOT NULL,
            idea TEXT NOT NULL,
            has_clients ENUM('Да', 'Нет') NOT NULL,
            created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
            status ENUM('new', 'in_progress', 'completed', 'rejected') DEFAULT 'new'
        ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci
    ";
    $pdo->exec($createTable);
    
    // Подготавливаем запрос для вставки данных
    $stmt = $pdo->prepare("
        INSERT INTO applications (name, phone, idea, has_clients) 
        VALUES (?, ?, ?, ?)
    ");
    
    // Выполняем запрос
    $stmt->execute([$name, $phone, $idea, $clients]);
    
    // Получаем ID новой записи
    $applicationId = $pdo->lastInsertId();
    
    // Отправляем email уведомление (опционально)
    $to = 'shipkovd@gmail.com';
    $subject = 'Новая заявка с сайта CODE EQUITY';
    $message = "
        Новая заявка #$applicationId
        
        Имя: $name
        Телефон: $phone
        Идея: $idea
        Есть клиенты: $clients
        
        Дата: " . date('Y-m-d H:i:s') . "
    ";
    
    $headers = [
        'From: noreply@codeequity.ru',
        'Reply-To: noreply@codeequity.ru',
        'Content-Type: text/plain; charset=UTF-8',
        'X-Mailer: PHP/' . phpversion()
    ];
    
    // Отправляем email (раскомментируйте, если нужно)
    // mail($to, $subject, $message, implode("\r\n", $headers));
    
    // Возвращаем успешный ответ
    echo json_encode([
        'success' => true,
        'message' => 'Заявка успешно отправлена! Мы свяжемся с вами в течение 24 часов.',
        'application_id' => $applicationId
    ]);
    
} catch (PDOException $e) {
    // Логируем ошибку
    error_log("Database error: " . $e->getMessage());
    
    http_response_code(500);
    echo json_encode([
        'error' => 'Database error',
        'message' => 'Произошла ошибка при сохранении заявки. Попробуйте позже.'
    ]);
} catch (Exception $e) {
    // Логируем ошибку
    error_log("General error: " . $e->getMessage());
    
    http_response_code(500);
    echo json_encode([
        'error' => 'Server error',
        'message' => 'Произошла ошибка на сервере. Попробуйте позже.'
    ]);
}
?>
