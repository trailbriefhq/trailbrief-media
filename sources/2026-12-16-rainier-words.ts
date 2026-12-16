// Word timings for the Dec 16, 2026 would-you-climb-rainier video, ms in the RAW voice after the splice.
// Take 3 (Speko synthesis 524d1319-5503-4fbf-a45b-1530f9137e51, matched the script word for word) with the fee sentence
// replaced by "In 2026, each climber pays 82 dollars a climb." (synthesis 9a1d2da4-c4c4-4199-b937-3ebcc08460b5, matched word
// for word; its 170 ms pause before "82" trimmed to ~60 ms) spliced in at 20.62 s, then 0.22 s of silence, then take 3 from 23.12 s ("Thousands ...", +2.20 s). Punctuation from the script.
import { Word } from "./story-kit";

export const RAINIER_WORDS: Word[] = [
  ["Would", 0, 300], ["you", 300, 500], ["climb", 500, 1100], ["Mount", 1100, 1300], ["Rainier?", 1300, 2100], ["It's", 2300, 2500], ["a", 2500, 2500], ["volcano,", 2500, 3400], ["14,410", 3500, 5400],
  ["feet", 5400, 5600], ["tall.", 5600, 6000], ["No", 6500, 6700], ["peak", 6700, 7000], ["in", 7000, 7100], ["the", 7100, 7200], ["lower", 7200, 7500], ["48", 7500, 7900], ["has", 7900, 8100],
  ["more", 8100, 8400], ["glacier", 8400, 8800], ["ice.", 8800, 9200], ["To", 9600, 9600], ["reach", 9600, 9900], ["the", 9900, 10000], ["top,", 10000, 10400], ["you", 10400, 10500], ["climb", 10500, 10900],
  ["over", 10900, 11200], ["9,000", 11200, 12100], ["feet.", 12100, 12600], ["You", 12800, 12800], ["need", 12800, 13000], ["rope", 13000, 13300], ["skills", 13300, 13700], ["to", 13700, 13800], ["cross", 13800, 14100],
  ["the", 14100, 14200], ["ice.", 14200, 14600], ["So,", 15200, 15400], ["can", 15400, 15600], ["you", 15600, 15700], ["just", 15700, 16100], ["show", 16100, 16300], ["up", 16300, 16400], ["and", 16400, 16500],
  ["climb?", 16500, 16900], ["No.", 17600, 18000], ["To", 18000, 18200], ["step", 18200, 18400], ["on", 18400, 18600], ["a", 18600, 18600], ["glacier,", 18600, 19100], ["you", 19100, 19200], ["need", 19200, 19400],
  ["a", 19400, 19500], ["climbing", 19500, 20000], ["permit.", 20000, 20400], ["In", 20720, 20820], ["2026,", 20820, 22320], ["each", 22420, 22620], ["climber", 22620, 23020], ["pays", 23020, 23480], ["82", 23510, 24010], ["dollars", 24010, 24510], ["a", 24510, 24610], ["climb.", 24610, 24910], ["Thousands", 25400, 26000], ["make", 26000, 26300], ["it", 26300, 26400], ["to", 26400, 26400], ["the", 26400, 26600], ["top", 26600, 26900], ["every", 26900, 27200], ["year.", 27200, 27600], ["So,", 27600, 28100], ["would", 28300, 28600], ["you?", 28600, 28900], ["Yes,", 29500, 30000], ["or", 30100, 30200], ["no?", 30200, 30400],
];
