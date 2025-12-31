export default function GiftModal({
  text,
  onClose
}: {
  text: string
  onClose: () => void
}) {
  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center">
      <div className="bg-white text-black p-6 rounded-xl text-center max-w-sm shadow-xl">
        <div className="text-2xl mb-4">🎁</div>
        <p className="mb-4">{text}</p>
        <button onClick={onClose} className="bg-pink-300 px-4 py-2 rounded-lg">
          ปิด
        </button>
      </div>
    </div>
  )
}
