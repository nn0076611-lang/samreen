export default function Contact() {
  return (
    <div className="p-6 text-center">

      <h1 className="text-3xl font-bold mb-4">Support</h1>

      <form className="max-w-md mx-auto flex flex-col gap-4">

        <input
          type="text"
          placeholder="Your Name"
          className="p-2 border rounded"
        />

        <input
          type="email"
          placeholder="Your Email"
          className="p-2 border rounded"
        />

        <textarea
          placeholder="Your Issue / Message"
          className="p-2 border rounded"
        />

        <button className="bg-black text-white p-2 rounded hover:bg-gray-800">
          Submit
        </button>

      </form>

    </div>
  );
}