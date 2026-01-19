export const challenges = [
  "https://ubiquitous-biscotti-6ab69c.netlify.app",
  "https://admiring-williams-93ee52.netlify.app",
  "https://wizardly-mcnulty-443ed1.netlify.app",
  "https://compassionate-ardinghelli-bf1916.netlify.app",
  "https://youthful-elion-414e14.netlify.app",
  "https://priceless-goldstine-17765b.netlify.app",
  "https://tender-shaw-99bc45.netlify.app",
  "https://quirky-noyce-9fa689.netlify.app",
  "https://nifty-mayer-4f3992.netlify.app",
  "https://inspiring-albattani-aec701.netlify.app",
  "https://romantic-kilby-3ead45.netlify.app",
  "https://hopeful-almeida-92fc7b.netlify.app",
  "https://sad-kalam-d55626.netlify.app",
  "https://affectionate-lichterman-efd913.netlify.app",
  "https://mystifying-clarke-04777e.netlify.app",
  "https://relaxed-fermat-e90269.netlify.app",
  "https://slack-loading.netlify.app",
  "https://stoic-goldberg-2d14f2.netlify.app",
  "https://inspiring-heisenberg-d9ac4b.netlify.app",
  "https://agitated-fermi-e5b7c4.netlify.app",
  "https://inspiring-haibt-d90b74.netlify.app",
  "https://reverent-mclean-efe985.netlify.app",
  "https://heuristic-hypatia-07481b.netlify.app",
  "https://luxury-arithmetic-bf109e.netlify.app",
  "https://darling-nasturtium-85b190.netlify.app",
  "https://effortless-hotteok-a3f763.netlify.app",
  "https://tranquil-kangaroo-c8bd84.netlify.app",
  "https://inspiring-unicorn-b2d340.netlify.app",
  "https://tourmaline-tanuki-897157.netlify.app",
  "https://chic-bonbon-6ba6d6.netlify.app",
  "https://eloquent-dubinsky-f8766b.netlify.app",
  "https://awesome-lalande-419ad7.netlify.app",
  "https://chaldduk.netlify.app",
  "https://hangeulday.netlify.app",
  "https://jyeongmin.netlify.app",
  "https://happy-colden-264b98.netlify.app",
  "https://unruffled-heisenberg-a35ee1.netlify.app",
  "https://stoic-agnesi-3983c1.netlify.app",
  "https://thirsty-mccarthy-a2fc58.netlify.app",
  "https://naughty-jennings-79e107.netlify.app",
  "https://brave-cray-ac85cb.netlify.app",
  "https://pedantic-bardeen-dbc319.netlify.app",
  "https://angry-ptolemy-b61413.netlify.app",
  "https://awesome-rosalind-91a486.netlify.app",
  "https://brave-minsky-4e2ded.netlify.app",
  "https://adoring-wiles-7ea270.netlify.app",
  "https://youthful-varahamihira-aa0bd0.netlify.app",
  "https://heuristic-curran-590376.netlify.app",
  "https://practical-euclid-4f5cdf.netlify.app",
  "https://nifty-babbage-63f79c.netlify.app",
  "https://just-daily.netlify.app",
  "https://relaxed-nightingale-43669e.netlify.app",
  "https://friendly-clarke-4d201d.netlify.app"
].map(url => {
  const hostname = new URL(url).hostname;
  const subdomain = hostname.split('.')[0];
  
  const nameParts = subdomain.split('-');
  
  let displayName = subdomain;
  if (nameParts.length > 2) {
      const lastPart = nameParts[nameParts.length - 1];
      if (/^[0-9a-f]{6}$/.test(lastPart)) {
          nameParts.pop();
      }
  }
  
  displayName = nameParts.map(part => part.charAt(0).toUpperCase() + part.slice(1)).join(' ');

  return {
    url,
    title: displayName,
    id: subdomain
  };
});
