export const scrollToSection = (sectionId,scrollContainerRef,setActiveSection) => {
    const container = scrollContainerRef?.current;
    const element = document.getElementById(sectionId);
    // console.log("scrollToSection")
    if (container && element) {
      const offsetTop = element.offsetTop - 90;
      container.scrollTo({ top: offsetTop, behavior: "smooth" });
      setActiveSection?.(sectionId);
    }
  };