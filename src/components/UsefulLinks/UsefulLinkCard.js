import React from "react";
import { motion } from "framer-motion";
import { FiTrash, FiEdit, FiExternalLink } from "react-icons/fi";

const UsefulLinkCard = ({ link, onEdit, onDelete, onToggleStatus }) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="bg-white p-4 rounded-2xl shadow hover:shadow-lg transition"
    >
      <h2 className="text-lg font-semibold">{link.title}</h2>
      <a href={link.url} target="_blank" rel="noopener noreferrer" className="text-blue-600 text-sm flex items-center gap-1">
        Visit <FiExternalLink />
      </a>
      <p className="text-sm text-gray-600 mt-2">{link.notes}</p>
      <div className="flex justify-between items-center mt-4 text-sm">
        <span className="px-2 py-1 rounded-full bg-gray-100 text-gray-600">{link.category}</span>
        <span
          onClick={onToggleStatus}
          className={`cursor-pointer px-2 py-1 rounded-full ${
            link.status === "Read" ? "bg-green-100 text-green-700" : "bg-yellow-100 text-yellow-700"
          }`}
        >
          {link.status}
        </span>
      </div>
      <div className="flex justify-end gap-3 mt-4 text-gray-500">
        <FiEdit className="cursor-pointer hover:text-blue-600" onClick={onEdit} />
        <FiTrash className="cursor-pointer hover:text-red-600" onClick={onDelete} />
      </div>
    </motion.div>
  );
};

export default UsefulLinkCard;
