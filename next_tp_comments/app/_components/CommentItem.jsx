export default function CommentItem({ name, body, email }) {
  return (
    <li>
      <h2>{name}</h2>
      <p>{body}</p>
      <p>Posted by : {email}</p>
    </li>
  );
}
