import { Injectable, signal, computed } from '@angular/core';

@Injectable({ providedIn: 'root' })
export class UserService {
  // Private signal for state
  private userState = signal({ name: 'Guest', email: '', isAdmin: false });

  // Public computed signal (read-only)
  user = computed(() => this.userState());

  updateUser(name: string, email: string) {
    this.userState.set({ name, email, isAdmin: true });
  }
}