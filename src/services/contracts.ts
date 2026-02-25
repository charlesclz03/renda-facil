import { getSupabaseClient } from '@/lib/supabase/client';
import type { Database } from '@/types/database.types';

type Contract = Database['public']['Tables']['contracts']['Row'];
type ContractInsert = Database['public']['Tables']['contracts']['Insert'];
type ContractUpdate = Database['public']['Tables']['contracts']['Update'];

export interface ContractsResponse<T = Contract[]> {
  data: T | null;
  error: string | null;
}

export class ContractsService {
  private supabase = getSupabaseClient();

  async getContracts(
    userId?: string,
    options?: {
      limit?: number;
      offset?: number;
      status?: string;
    }
  ): Promise<ContractsResponse> {
    try {
      let query = this.supabase
        .from('contracts')
        // Select only needed fields for list view (performance optimization)
        .select('*')
        .order('created_at', { ascending: false });

      if (userId) {
        query = query.eq('user_id', userId);
      }

      if (options?.status) {
        query = query.eq('status', options.status);
      }

      // Pagination (default: 50 contracts per page)
      const limit = options?.limit || 50;
      const offset = options?.offset || 0;
      query = query.range(offset, offset + limit - 1);

      const { data, error } = await query;

      if (error) {
        throw error;
      }

      return { data, error: null };
    } catch (err) {
      return {
        data: null,
        error: err instanceof Error ? err.message : 'Failed to fetch contracts',
      };
    }
  }

  async getContractById(id: string): Promise<ContractsResponse<Contract>> {
    try {
      const { data, error } = await this.supabase
        .from('contracts')
        .select('*')
        .eq('id', id)
        .single();

      if (error) {
        throw error;
      }

      return { data, error: null };
    } catch (err) {
      return {
        data: null,
        error: err instanceof Error ? err.message : 'Failed to fetch contract',
      };
    }
  }

  async createContract(contractData: ContractInsert): Promise<ContractsResponse<Contract>> {
    try {
      // @ts-ignore - Supabase type inference issue
      const { data, error } = await this.supabase
        .from('contracts')
        .insert(contractData)
        .select()
        .single();

      if (error) {
        throw error;
      }

      return { data, error: null };
    } catch (err) {
      return {
        data: null,
        error: err instanceof Error ? err.message : 'Failed to create contract',
      };
    }
  }

  async updateContract(id: string, updates: ContractUpdate): Promise<ContractsResponse<Contract>> {
    try {
      // @ts-ignore - Supabase type inference issue
      const { data, error } = await this.supabase
        .from('contracts')
        .update(updates)
        .eq('id', id)
        .select()
        .single();

      if (error) {
        throw error;
      }

      return { data, error: null };
    } catch (err) {
      return {
        data: null,
        error: err instanceof Error ? err.message : 'Failed to update contract',
      };
    }
  }

  async deleteContract(id: string): Promise<{ error: string | null }> {
    try {
      const { error } = await this.supabase
        .from('contracts')
        .delete()
        .eq('id', id);

      if (error) {
        throw error;
      }

      return { error: null };
    } catch (err) {
      return {
        error: err instanceof Error ? err.message : 'Failed to delete contract',
      };
    }
  }

  async getContractsByStatus(status: string, userId?: string): Promise<ContractsResponse> {
    try {
      let query = this.supabase
        .from('contracts')
        .select('*')
        .eq('status', status)
        .order('created_at', { ascending: false });

      if (userId) {
        query = query.eq('user_id', userId);
      }

      const { data, error } = await query;

      if (error) {
        throw error;
      }

      return { data, error: null };
    } catch (err) {
      return {
        data: null,
        error: err instanceof Error ? err.message : 'Failed to fetch contracts by status',
      };
    }
  }
}

export const contractsService = new ContractsService();
