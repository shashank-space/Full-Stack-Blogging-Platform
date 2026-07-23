function Footer() {
  return (
    <footer className="bg-white border-t mt-10">
      <div className="container mx-auto py-6 text-center text-gray-600">

        <p>
          © {new Date().getFullYear()} BlogHub
        </p>

        <p className="text-sm mt-2">
          Built with React, Node.js, Express & MongoDB
        </p>

      </div>
    </footer>
  );
}

export default Footer;