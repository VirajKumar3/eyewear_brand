import { supabase } from './supabaseClient';

export interface Product {
  id?: string;
  _id?: string; // for compatibility with existing MongoDB data
  name: string;
  brand: string;
  price: number;
  category: string;
  gender: string;
  stock: number;
  image?: string;
  description?: string;
}

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
const USE_SUPABASE = process.env.NEXT_PUBLIC_USE_SUPABASE === 'true' && supabaseUrl && !supabaseUrl.includes('placeholder-id');

export const getProducts = async (): Promise<Product[]> => {
  if (USE_SUPABASE) {
    const { data, error } = await supabase
      .from('products')
      .select('*');
    
    if (error) throw error;
    return data || [];
  } else {
    // Fallback to local Express backend for now
    const res = await fetch('http://localhost:8080/api/products');
    const data = await res.json();
    return data.products || [];
  }
};

export const addProduct = async (product: Partial<Product>) => {
  if (USE_SUPABASE) {
    const { data, error } = await supabase
      .from('products')
      .insert([product])
      .select();
    
    if (error) throw error;
    return data;
  } else {
    const res = await fetch('http://localhost:8080/api/products', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(product)
    });
    return await res.json();
  }
};

export const updateProduct = async (id: string, product: Partial<Product>) => {
  if (USE_SUPABASE) {
    const { data, error } = await supabase
      .from('products')
      .update(product)
      .eq('id', id)
      .select();
    
    if (error) throw error;
    return data;
  } else {
    const res = await fetch(`http://localhost:8080/api/products/${id}`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(product)
    });
    return await res.json();
  }
};

export const deleteProduct = async (id: string) => {
  if (USE_SUPABASE) {
    const { error } = await supabase
      .from('products')
      .delete()
      .eq('id', id);
    
    if (error) throw error;
    return { success: true };
  } else {
    const res = await fetch(`http://localhost:8080/api/products/${id}`, {
      method: 'DELETE'
    });
    return await res.json();
  }
};
