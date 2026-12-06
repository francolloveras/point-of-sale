import ProfilePicture from '@/src/components/profile-picture'
import user from '@/src/data/user.json'

export default function Header() {
  return (
    <header className="border-b border-neutral-200/80 bg-white text-neutral-900">
      <div className="container mx-auto flex max-w-6xl items-center justify-between gap-6 px-4 py-3.5">
        <h1 className="font-medium text-neutral-900 text-2xl">PointOfSale</h1>
        <div className="flex gap-x-3 items-center">
          <ProfilePicture user={user} />
          <div>
            <p>{user.name}</p>
            <p className="leading-2.5 text-xs text-neutral-700">{user.rol}</p>
          </div>
        </div>
      </div>
    </header>
  )
}
