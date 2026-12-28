import { CanActivateFn, Router } from '@angular/router';
import { inject } from '@angular/core';
import { SupabaseService } from '../supabase.service';

export const authPageGuard: CanActivateFn = async () => {
  const supabase = inject(SupabaseService);
  const router = inject(Router);

  const { data, error } = await supabase.client.auth.getSession();
  if (error) throw error;

  return data.session ? router.createUrlTree(['/dashboard']) : true;
};