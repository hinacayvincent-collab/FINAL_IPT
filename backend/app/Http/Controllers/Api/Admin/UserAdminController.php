<?php

namespace App\Http\Controllers\Api\Admin;

use App\Http\Controllers\Controller;
use App\Models\User;
use Illuminate\Http\Request;

class UserAdminController extends Controller
{
    public function index()
    {
        $users = User::query()
            ->orderBy('id', 'desc')
            ->get()
            ->map(fn (User $u) => $this->shapeUser($u))
            ->values();

        return response()->json(['users' => $users]);
    }

    public function deactivate(Request $request)
    {
        $data = $request->validate([
            'id' => ['required', 'integer', 'exists:users,id'],
        ]);

        /** @var User $target */
        $target = User::findOrFail($data['id']);

        // Don't allow deactivating admins (simple safety)
        if (($target->role ?? 'user') === 'admin') {
            return response()->json(['message' => 'Cannot deactivate admin account.'], 422);
        }

        $target->active = false;
        $target->save();

        // Revoke tokens so they get logged out everywhere
        $target->tokens()->delete();

        return response()->json(['user' => $this->shapeUser($target)]);
    }

    private function shapeUser(User $user): array
    {
        return [
            'id' => $user->id,
            'name' => $user->name,
            'email' => $user->email,
            'role' => $user->role ?? 'user',
            'active' => (bool) ($user->active ?? true),
        ];
    }
}

