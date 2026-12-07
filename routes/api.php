<?php

use App\Http\Controllers\Api\AuthController;
use App\Http\Controllers\Api\LibroController;
use Illuminate\Support\Facades\Route;

Route::post('/auth/register', [AuthController::class, 'register']);
Route::post('/auth/login', [AuthController::class, 'login']);

Route::middleware('auth:sanctum')->group(function () {
    Route::get('/auth/user', [AuthController::class, 'user']);
    Route::post('/auth/logout', [AuthController::class, 'logout']);

    Route::apiResource('libros', LibroController::class)->parameters(['libros' => 'id']);
});
