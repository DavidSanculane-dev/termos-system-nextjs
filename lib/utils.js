
export function formatDate(d){
  try{
    const dt = new Date(d)
    return dt.toLocaleDateString('pt-PT', { year:'numeric', month:'2-digit', day:'2-digit'})
  }catch{
    return d
  }
}
