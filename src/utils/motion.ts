export function ContainerAnimation() {
  return {
    hidden: { opacity: 0, scale: 0.8 },
    visible: {
      opacity: 1,
      scale: 1,
      transition: {
        type: "spring",
        stiffness: 300,
        damping: 15,
        delayChildren: 0.3,
        staggerChildren: 0.2,
      },
    },
  };
}

export const bounceEffect = (delay = 0) => ({
  hidden: {
    opacity: 0,
    translateY: 50,
  },
  visible: {
    opacity: 1,
    translateY: 0,
    scale: [1, 1.1, 1],
    transition: {
      type: "spring",
      stiffness: 300,
      damping: 20,
      delay,
      scale: {
        type: "spring",
        stiffness: 500,
        damping: 15,
        duration: 0.5,
      },
    },
  },
});

// export function ContainerVariants() {
//   return {
//     hidden: { opacity: 0, y: 20 },
//     visible: {
//       opacity: 1,
//       y: 0,
//       transition: {
//         staggerChildren: 0.1, // Stagger the animation of child components
//       },
//     },
//   };
// }
// export function ItemVariants() {
//   return {
//     hidden: { opacity: 0, y: 20 },
//     visible: {
//       opacity: 1,
//       y: 0,
//       transition: {
//         staggerChildren: 0.1, // Stagger the animation of child components
//       },
//     },
//   };
// }
