"use server";

import { signInGoogle } from "../actions/auth";

export async function signInWithGoogle() {
  await signInGoogle();
}
