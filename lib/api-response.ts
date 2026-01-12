import { NextResponse } from "next/server";

interface ApiResponse<T> {
  success: boolean;
  message?: string;
  data?: T;
  error?: any;
}

export function sendSuccess<T>(
  data: T,
  message: string = "Success",
  status: number = 200
) {
  return NextResponse.json({ success: true, message, data }, { status });
}

export function sendError(
  message: string = "Something went wrong",
  status: number = 500,
  error?: any
) {
  return NextResponse.json({ success: false, message, error }, { status });
}
