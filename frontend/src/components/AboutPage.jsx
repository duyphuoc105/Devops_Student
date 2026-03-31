export default function AboutPage() {
  const studentName = import.meta.env.VITE_STUDENT_NAME || 'Dam Pham Tien'
  const studentId = import.meta.env.VITE_STUDENT_ID || 'YOUR_STUDENT_ID'
  const studentClass = import.meta.env.VITE_STUDENT_CLASS || 'YOUR_CLASS'

  return (
    <main>
      <section className="card">
        <h2>Thong tin sinh vien</h2>
        <p><strong>Ho ten:</strong> {studentName}</p>
        <p><strong>Ma so sinh vien:</strong> {studentId}</p>
        <p><strong>Lop:</strong> {studentClass}</p>
      </section>
    </main>
  )
}
