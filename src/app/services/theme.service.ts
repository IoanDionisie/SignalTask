import { DOCUMENT } from '@angular/common';
import { Injectable, effect, inject, signal } from '@angular/core';

export type AppTheme = 'light' | 'dark' | 'forest' | 'sunset' | 'business';

export interface ThemeOption {
    id: AppTheme,
    label: string
}

@Injectable({
    providedIn: 'root'
})

export class ThemeService {
    private readonly document = inject(DOCUMENT);
    private readonly STORAGE_KEY = 'app-theme';

    readonly availableThemes: ThemeOption[] = [
        {id: 'forest', label: 'Forest'},
        {id: 'business', label: 'Business'}
    ];

    readonly currentTheme = signal<AppTheme>(this.getInitialTheme());

     constructor() {
        // Automatically runs on startup and whenever currentTheme() changes
        effect(() => {
            const theme = this.currentTheme();
            this.document.documentElement.setAttribute('data-theme', theme);
            localStorage.setItem(this.STORAGE_KEY, theme);
        });
    }

    setTheme(theme: AppTheme): void {
        this.currentTheme.set(theme);
    }

    private getInitialTheme(): AppTheme {
        const saved = localStorage.getItem(this.STORAGE_KEY) as AppTheme | null;
        const isValid = this.availableThemes.some((t) => t.id === saved);
        return isValid && saved ? saved : 'light';
    }
}