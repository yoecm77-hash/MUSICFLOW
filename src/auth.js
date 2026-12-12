export async function registrarUsuario(supabase, email, password) {
  const { data, error } = await supabase.auth.signUp({
    email: email,
    password: password
  });

  if (error) {
    alert(error.message);
    return null;
  }

  alert('¡Bienvenido a MUSICFLOW!');
  return data;
}

export async function iniciarSesion(supabase, email, password) {
  const { data, error } = await supabase.auth.signInWithPassword({
    email: email,
    password: password
  });

  if (error) {
    alert(error.message);
    return null;
  }

  alert('Sesión iniciada correctamente');
  return data;
}
