<?php

namespace App\Http\Controllers\Stays;

use App\Http\Controllers\Controller;
use App\Models\SupportMessage;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;
use Illuminate\Validation\Rule;

class SupportMessageController extends Controller
{
    public const RECIPIENTS = ['customer_service', 'property'];

    /**
     * Save a message for Customer Service or a property. Signed-in accounts send from their own email.
     */
    public function store(Request $request): JsonResponse
    {
        $user = $request->user();

        $validated = $request->validate([
            'message' => ['required', 'string', 'max:2000'],
            'email' => [$user ? 'nullable' : 'required', 'email', 'max:255'],
            'recipient' => ['sometimes', Rule::in(self::RECIPIENTS)],
            'booking_reference' => ['nullable', 'required_if:recipient,property', 'string', 'max:40'],
        ], [
            'message.required' => 'Write a message before sending.',
            'message.max' => 'Keep your message under 2,000 characters.',
            'booking_reference.required_if' => 'Choose the booking this message is about.',
        ]);

        $message = SupportMessage::query()->create([
            'user_id' => $user?->id,
            'recipient' => $validated['recipient'] ?? 'customer_service',
            'booking_reference' => $validated['booking_reference'] ?? null,
            'email' => $user?->email ?? $validated['email'],
            'message' => trim($validated['message']),
        ]);

        return response()->json(['data' => [
            'id' => $message->id,
            'email' => $message->email,
        ]], 201);
    }
}
