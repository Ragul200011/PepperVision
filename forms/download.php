<?php
/**
 * Document & Presentation Download Handler
 * Handles individual file and folder downloads from assets/documents and assets/presentation
 */

header('Content-Type: application/json');

$request = isset($_GET['type']) ? $_GET['type'] : '';
$path = isset($_GET['path']) ? $_GET['path'] : '';
$file = isset($_GET['file']) ? $_GET['file'] : '';
$source = isset($_GET['source']) ? $_GET['source'] : 'documents'; // 'documents' or 'presentation'

// Security: Prevent directory traversal
function normalizePath($path) {
    return str_replace('\\', '/', trim($path));
}

function validatePath($path) {
    $path = normalizePath($path);
    if ($path === '' || strpos($path, '..') !== false || strpos($path, './') === 0 || strpos($path, '/') === 0) {
        return false;
    }
    return true;
}

// Validate source directory
function validateSource($source) {
    return in_array($source, ['documents', 'presentation']);
}

function getAllowedAssetDirectories() {
    $directories = [];

    $documentsDir = realpath(__DIR__ . '/../assets/documents');
    if ($documentsDir !== false) {
        $directories[] = normalizePath($documentsDir);
    }

    $presentationDir = realpath(__DIR__ . '/../assets/presentation');
    if ($presentationDir !== false) {
        $directories[] = normalizePath($presentationDir);
    }

    return $directories;
}

function isWithinAllowedDirectories($absolutePath, $allowedDirectories) {
    $absolutePath = normalizePath($absolutePath);

    foreach ($allowedDirectories as $allowedDirectory) {
        $allowedPrefix = rtrim($allowedDirectory, '/') . '/';
        if (strpos($absolutePath, $allowedPrefix) === 0) {
            return true;
        }
    }

    return false;
}

function resolveAssetPath($relativePath, $allowedDirectories) {
    $relativePath = normalizePath($relativePath);

    if (!validatePath($relativePath)) {
        return false;
    }

    if (strpos($relativePath, 'assets/documents/') !== 0 && strpos($relativePath, 'assets/presentation/') !== 0) {
        return false;
    }

    $baseDir = false;
    if (strpos($relativePath, 'assets/documents/') === 0) {
        $baseDir = realpath(__DIR__ . '/../assets/documents');
    } elseif (strpos($relativePath, 'assets/presentation/') === 0) {
        $baseDir = realpath(__DIR__ . '/../assets/presentation');
    }

    if ($baseDir === false) {
        return false;
    }

    $baseDir = normalizePath($baseDir);
    if (!in_array($baseDir, $allowedDirectories)) {
        return false;
    }

    return $baseDir . '/' . basename($relativePath);
}

function streamFile($filePath) {
    $mimeTypes = [
        'pdf' => 'application/pdf',
        'pptx' => 'application/vnd.openxmlformats-officedocument.presentationml.presentation',
        'xlsx' => 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet',
    ];

    $ext = strtolower(pathinfo($filePath, PATHINFO_EXTENSION));
    $mimeType = isset($mimeTypes[$ext]) ? $mimeTypes[$ext] : 'application/octet-stream';

    header('Content-Type: ' . $mimeType);
    header('Content-Disposition: attachment; filename="' . basename($filePath) . '"');
    header('Content-Length: ' . filesize($filePath));
    header('Pragma: public');
    header('Cache-Control: public, must-revalidate, max-age=0');

    readfile($filePath);
    exit;
}

// Download single file
if ($request === 'file' && !empty($path)) {
    $allowedDirectories = getAllowedAssetDirectories();
    $filePath = resolveAssetPath($path, $allowedDirectories);

    if ($filePath === false) {
        http_response_code(400);
        echo json_encode(['error' => 'Invalid request']);
        exit;
    }

    if (!file_exists($filePath) || !is_file($filePath)) {
        http_response_code(404);
        echo json_encode(['error' => 'File not found']);
        exit;
    }

    streamFile($filePath);
}

if ($request === 'file' && !empty($file)) {
    if (!validatePath($file) || !validateSource($source)) {
        http_response_code(400);
        echo json_encode(['error' => 'Invalid request']);
        exit;
    }

    $allowedDirectories = getAllowedAssetDirectories();
    $assetPath = 'assets/' . $source . '/' . basename($file);
    $filePath = resolveAssetPath($assetPath, $allowedDirectories);

    if ($filePath === false) {
        http_response_code(400);
        echo json_encode(['error' => 'Invalid file path']);
        exit;
    }

    if (!file_exists($filePath) || !is_file($filePath)) {
        http_response_code(404);
        echo json_encode(['error' => 'File not found']);
        exit;
    }

    streamFile($filePath);
}

// Download all documents as ZIP
if ($request === 'all') {
    $zipPath = tempnam(sys_get_temp_dir(), 'project_docs_');
    $zip = new ZipArchive();
    
    if ($zip->open($zipPath, ZipArchive::CREATE | ZipArchive::OVERWRITE) === true) {
        // Add documents
        $documentsDir = realpath(__DIR__ . '/../assets/documents');
        if (is_dir($documentsDir)) {
            $files = new RecursiveIteratorIterator(
                new RecursiveDirectoryIterator($documentsDir),
                RecursiveIteratorIterator::LEAVES_ONLY
            );
            foreach ($files as $file) {
                if (!$file->isDir()) {
                    $filePath = $file->getRealPath();
                    $relativePath = 'Documents/' . substr($filePath, strlen($documentsDir) + 1);
                    $zip->addFile($filePath, $relativePath);
                }
            }
        }
        
        // Add presentations
        $presentationDir = realpath(__DIR__ . '/../assets/presentation');
        if (is_dir($presentationDir)) {
            $files = new RecursiveIteratorIterator(
                new RecursiveDirectoryIterator($presentationDir),
                RecursiveIteratorIterator::LEAVES_ONLY
            );
            foreach ($files as $file) {
                if (!$file->isDir()) {
                    $filePath = $file->getRealPath();
                    $relativePath = 'Presentations/' . substr($filePath, strlen($presentationDir) + 1);
                    $zip->addFile($filePath, $relativePath);
                }
            }
        }
        
        $zip->close();
        
        if (file_exists($zipPath)) {
            header('Content-Type: application/zip');
            header('Content-Disposition: attachment; filename="PepperVision_Documentation.zip"');
            header('Content-Length: ' . filesize($zipPath));
            header('Pragma: public');
            header('Cache-Control: public, must-revalidate, max-age=0');
            
            readfile($zipPath);
            unlink($zipPath);
            exit;
        }
    }
    
    http_response_code(500);
    echo json_encode(['error' => 'Could not create ZIP file']);
    exit;
}

http_response_code(400);
echo json_encode(['error' => 'Invalid request']);
exit;
?>
