<?php

namespace Tests\Feature;

use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Auth;
use Illuminate\Support\Facades\Schema;
use PHPUnit\Framework\Attributes\DataProvider;
use Tests\TestCase;

class ApiAuthenticationTest extends TestCase
{
    protected function setUp(): void
    {
        parent::setUp();

        Schema::create('users', function (Blueprint $table): void {
            $table->id();
            $table->string('name');
            $table->string('email')->unique();
            $table->timestamp('email_verified_at')->nullable();
            $table->string('password');
            $table->rememberToken();
            $table->timestamps();
        });

        Schema::create('personal_access_tokens', function (Blueprint $table): void {
            $table->id();
            $table->morphs('tokenable');
            $table->text('name');
            $table->string('token', 64)->unique();
            $table->text('abilities')->nullable();
            $table->timestamp('last_used_at')->nullable();
            $table->timestamp('expires_at')->nullable()->index();
            $table->timestamps();
        });
    }

    public function test_registration_requires_valid_account_details(): void
    {
        $this->postJson('/api/auth/register', [])->assertUnprocessable()
            ->assertJsonValidationErrors(['name', 'email', 'password']);
    }

    #[DataProvider('invalidRegistrationPasswords')]
    public function test_registration_rejects_passwords_missing_a_required_character(string $password, string $expectedMessage): void
    {
        $this->postJson('/api/auth/register', [
            'name' => 'Lectora Nimbo',
            'email' => 'password-rules@example.test',
            'password' => $password,
            'password_confirmation' => $password,
        ])->assertUnprocessable()
            ->assertJsonPath('errors.password.0', $expectedMessage);
    }

    public static function invalidRegistrationPasswords(): array
    {
        return [
            'uppercase required' => ['lectura2026!', 'La contraseña debe incluir al menos una letra mayúscula.'],
            'number required' => ['Lectura-segura!', 'La contraseña debe incluir al menos un número.'],
            'special character required' => ['Lectura2026', 'La contraseña debe incluir al menos un carácter especial.'],
            'minimum length required' => ['A1!', 'La contraseña debe tener al menos 8 caracteres.'],
        ];
    }

    public function test_login_requires_credentials(): void
    {
        $this->postJson('/api/auth/login', [])->assertUnprocessable()
            ->assertJsonValidationErrors(['email', 'password']);
    }

    public function test_registration_returns_a_token_and_protected_profile(): void
    {
        $response = $this->postJson('/api/auth/register', [
            'name' => 'Lectora Nimbo',
            'email' => 'lectora@example.test',
            'password' => 'Lectura-2026!',
            'password_confirmation' => 'Lectura-2026!',
        ]);

        $response->assertCreated()->assertJsonPath('user.name', 'Lectora Nimbo');
        $token = $response->json('token');

        $this->withToken($token)->getJson('/api/auth/user')
            ->assertOk()
            ->assertJsonPath('email', 'lectora@example.test');
    }

    public function test_logout_revokes_the_current_access_token(): void
    {
        $token = $this->postJson('/api/auth/register', [
            'name' => 'Lectora Nimbo',
            'email' => 'logout@example.test',
            'password' => 'Lectura-2026!',
            'password_confirmation' => 'Lectura-2026!',
        ])->json('token');

        $this->withToken($token)->postJson('/api/auth/logout')->assertOk();
        Auth::forgetGuards();
        $this->getJson('/api/auth/user')->assertUnauthorized();
    }

    public function test_invalid_credentials_are_rejected(): void
    {
        $this->postJson('/api/auth/login', [
            'email' => 'missing@example.test',
            'password' => 'incorrecta',
        ])->assertUnprocessable()->assertJsonValidationErrors('email');
    }

    public function test_library_routes_require_authentication(): void
    {
        $this->getJson('/api/libros')->assertUnauthorized();
        $this->getJson('/api/auth/user')->assertUnauthorized();
    }

    public function test_spa_routes_return_the_react_application(): void
    {
        $this->withoutVite();
        $this->get('/registro')->assertOk()->assertSee('id="root"', false);
    }
}
