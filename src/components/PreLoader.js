import React, { useRef, useState, useEffect } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Text } from '@react-three/drei';
import { motion } from 'framer-motion';

const AnimatedText = () => {
  const meshRef = useRef();
  const [currentWordIndex, setCurrentWordIndex] = useState(0);
  const [progress, setProgress] = useState(0);

  // BMIT-related words for rotation
  const bmitWords = [
    "BMIET",
    "Excellence",
    "Innovation",
    "Technology",
    "Engineering",
    "Education",
    "Research",
    "Development",
    "Excellence in Education",
    "Future Leaders"
  ];

  useFrame((state) => {
    if (meshRef.current) {
      // Rotation removed to stop word rotation
      // Keep vertical floating effect if desired:
      meshRef.current.position.y = Math.sin(state.clock.elapsedTime) * 0.1;
    }
    setProgress(Math.min(1, state.clock.elapsedTime / 3));

    // Change word every 2 seconds
    const wordChangeInterval = 0.5;
    const newIndex = Math.floor(state.clock.elapsedTime / wordChangeInterval) % bmitWords.length;
    if (newIndex !== currentWordIndex) {
      setCurrentWordIndex(newIndex);
    }
  });

  return (
    <group ref={meshRef} position={[0, 0, 0]}>
      <Text
        fontSize={0.5}
        color="white"
        anchorX="center"
        anchorY="middle"
        maxWidth={10}
        textAlign="center"
      >
        {bmitWords[currentWordIndex]}
      </Text>
    </group>
  );
};

const Preloader = ({ onComplete }) => {
  const [isVisible, setIsVisible] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => {
      setIsVisible(false);
      setTimeout(() => onComplete(), 500);
    }, 5000); // Increased time to see more words

    return () => clearTimeout(timer);
  }, [onComplete]);

  return (
    <motion.div
      initial={{ opacity: 1 }}
      animate={{ opacity: isVisible ? 1 : 0 }}
      transition={{ duration: 0.5 }}
      className="fixed inset-0 bg-black z-50 flex items-center justify-center"
    >
      <Canvas>
        <ambientLight intensity={0.5} />
        <pointLight position={[10, 10, 10]} />
        <AnimatedText />
      </Canvas>
      <div className="absolute bottom-10 text-white text-center">
        <p className="font-aeion text-lg mb-2">B.M. Institute Of Engineering And Technology</p>
        <p className="text-sm">Loading your campus experience...</p>

        {/* Loading bar */}
        <div className="w-48 h-1 bg-white/30 rounded-full mt-4 mx-auto">
          <motion.div
            className="h-full bg-white rounded-full"
            initial={{ width: "0%" }}
            animate={{ width: "100%" }}
            transition={{ duration: 5, ease: "linear" }}
          />
        </div>
      </div>
    </motion.div>
  );
};

export default Preloader;
