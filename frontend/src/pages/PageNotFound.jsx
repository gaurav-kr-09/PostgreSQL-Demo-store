import { Frown } from "lucide-react";
import { Link } from "react-router-dom";

function PageNotFound() {
  return (
    <div className="flex flex-col justify-center items-center h-96 space-y-4">
      <div className="bg-base-100 rounded-full p-6">
        <Frown className="size-12" />
      </div>
      <div className="text-center space-y-2">
        <h3 className="text-2xl font-semibold">
          Page not found
        </h3>
        <Link to={"/"} className="text-sm text-blue-500 hover:underline">
          Click to go to home page
        </Link>
      </div>
    </div>
  )
}

export default PageNotFound;