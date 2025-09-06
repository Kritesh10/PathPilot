import { useEffect } from 'react'
import { supabase } from './lib/supabase';

export default function TestSupabase() {
  useEffect(() => {
    console.log('Supabase client:', supabase)
    
    // Test if we can connect
    const testConnection = async () => {
      const { data, error } = await supabase.from('test').select('*').limit(1)
      console.log('Connection test:', { data, error })
    }
    
    testConnection()
  }, [])

  return <div>Check console for Supabase connection test</div>
}