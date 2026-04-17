<?php

namespace App\Http\Middleware;

use Closure;
use Illuminate\Http\Request;
use Symfony\Component\HttpFoundation\Response;

class EnsureUserIsActive
{
    public function handle(Request $request, Closure $next): Response
    {
        $user = $request->user();

        if ($user && property_exists($user, 'active') && !$user->active) {
            return response()->json([
                'message' => 'Account is deactivated.',
            ], 403);
        }

        return $next($request);
    }
}

