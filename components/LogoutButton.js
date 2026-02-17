
'use client'
import Button from './ui/button'

export default function LogoutButton(){
  const doLogout = async () => {
    await fetch('/api/auth/logout', { method: 'POST' })
    window.location.href = '/login'
  }
  return <Button onClick={doLogout}>Sair</Button>
}
