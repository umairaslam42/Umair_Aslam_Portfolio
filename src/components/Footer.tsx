import { motion } from "framer-motion";
import { Linkedin, Mail, Phone, Heart } from "lucide-react";

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="py-12 border-t border-border">
      <div className="container mx-auto px-6">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="text-center md:text-left"
          >
            <h3 className="text-2xl font-display font-bold gradient-text mb-2">
              Umair Aslam
            </h3>
            <p className="text-muted-foreground text-sm">
              Data Engineer & ML Specialist
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="flex gap-4"
          >
            <a
              href="https://www.linkedin.com/in/umair-aslam-5a79b3237/"
              target="_blank"
              rel="noopener noreferrer"
              className="w-10 h-10 rounded-full glass flex items-center justify-center hover:bg-primary/20 transition-colors group"
            >
              <Linkedin className="w-4 h-4 text-muted-foreground group-hover:text-primary transition-colors" />
            </a>
            <a
              href="mailto:uumairaslam846@gmail.com"
              className="w-10 h-10 rounded-full glass flex items-center justify-center hover:bg-primary/20 transition-colors group"
            >
              <Mail className="w-4 h-4 text-muted-foreground group-hover:text-primary transition-colors" />
            </a>
            <a
              href="https://wa.me/923442341585"
              target="_blank"
              rel="noopener noreferrer"
              className="w-10 h-10 rounded-full glass flex items-center justify-center hover:bg-primary/20 transition-colors group"
            >
              <Phone className="w-4 h-4 text-muted-foreground group-hover:text-primary transition-colors" />
            </a>
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="mt-8 pt-8 border-t border-border text-center"
        >
          <p className="text-muted-foreground text-sm flex items-center justify-center gap-1">
            © {currentYear} Umair Aslam. Made with{" "}
            <Heart className="w-4 h-4 text-destructive fill-destructive" /> in Pakistan
          </p>
        </motion.div>
      </div>
    </footer>
  );
};

export default Footer;
