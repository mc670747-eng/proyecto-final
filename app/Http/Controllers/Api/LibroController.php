<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\Libro;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;

class LibroController extends Controller
{
    public function index(): JsonResponse
    {
        return response()->json(Libro::query()->latest()->get());
    }

    public function store(Request $request): JsonResponse
    {
        $validated = $request->validate([
            'titulo' => 'required|string|max:255',
            'autor' => 'required|string|max:255',
            'genero' => 'nullable|string|max:255',
            'anio_publicacion' => 'nullable|integer|min:1|max:'.now()->year,
        ]);

        $libro = Libro::create($validated);

        return response()->json($libro, 201);
    }

    public function show(string $id): JsonResponse
    {
        return response()->json(Libro::findOrFail($id));
    }

    public function update(Request $request, string $id): JsonResponse
    {
        $libro = Libro::findOrFail($id);

        $validated = $request->validate([
            'titulo' => 'sometimes|required|string|max:255',
            'autor' => 'sometimes|required|string|max:255',
            'genero' => 'sometimes|nullable|string|max:255',
            'anio_publicacion' => 'sometimes|nullable|integer|min:1|max:'.now()->year,
        ]);

        $libro->update($validated);

        return response()->json($libro, 200);
    }

    public function destroy(string $id): JsonResponse
    {
        Libro::findOrFail($id)->delete();

        return response()->json(null, 204);
    }
}
