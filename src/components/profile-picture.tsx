/* eslint-disable @next/next/no-img-element */

export default function ProfilePicture({ user }: { user: { name: string; picture: string | null } }) {
  const letters = user.name
    .split(' ')
    .map((value) => value.trim().charAt(0))
    .join('')

  return (
    <div className="size-9 grid place-content-center rounded-full bg-pink-600">
      {user.picture ? (
        <img src={user.picture} alt={`Profile picture of ${user.name}`} />
      ) : (
        <div className="text-lg text-pink-100">{letters}</div>
      )}
    </div>
  )
}
