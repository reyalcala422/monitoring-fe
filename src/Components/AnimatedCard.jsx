import { motion } from "framer-motion";

export default function AnimatedCard({ children, className }) {
    return (
        <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 0.5 }}
            className={`p-4 rounded-xl shadow-lg ${className}`}
        >
            {children}
        </motion.div>
    );
}
