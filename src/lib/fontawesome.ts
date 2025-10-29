import { config, library } from "@fortawesome/fontawesome-svg-core";
import "@fortawesome/fontawesome-svg-core/styles.css";
import {
  faCheck,
  faTimes,
  faUser,
  faSearch,
  faPlay,
  faLock,
  faRightFromBracket,
  faHome,
  faGamepad
} from "@fortawesome/free-solid-svg-icons";

config.autoAddCss = false; // Avoid duplicate CSS
library.add(faUser, faCheck, faTimes, faSearch, faPlay, faLock, faRightFromBracket, faHome, faGamepad);
