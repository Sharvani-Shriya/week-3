export default function Profile() {
  return (
    <section>
      <h2>Profile</h2>
      <dl className="profile">
        <dt>Name</dt><dd>Asha Raman</dd>
        <dt>Department</dt><dd>Computer Science, final year</dd>
        <dt>Skills</dt><dd>React, JavaScript, SQL, Git</dd>
        <dt>Target roles</dt><dd>Software engineer, data analyst</dd>
      </dl>
      <p className="note">Sample data only. Nothing sensitive is stored in this app.</p>
    </section>
  );
}
