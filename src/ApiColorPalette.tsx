import { useState } from "react";
import "./index.css"
import { Button } from "antd";
import { LockOutlined, UnlockOutlined } from "@ant-design/icons";

interface ColorItem {
  hex: string;
  isLocked: boolean;
}

// Questa funzione trasforma tre numeri (r, g, b) in una stringa "#..."
const rgbToHex = (r, g, b) => {
  const componentToHex = (c: any) => {
    const hex = c.toString(16);
    return hex.length == 1 ? "0" + hex : hex;
  }
  return "#" + componentToHex(r) + componentToHex(g) + componentToHex(b);
}

export function ColorAPI() {
  const [color, setColor] = useState<ColorItem[] | undefined>([
    {hex: "#ffff", isLocked: false},
    {hex: "#ffff", isLocked: false},
    {hex: "#ffff", isLocked: false},
    {hex: "#ffff", isLocked: false},
    {hex: "#ffff", isLocked: false},
  ])
  const [loading, setLoading] = useState(false);

const fetchColors = async () => {
    setLoading(true);

    try {
      
      const url = "http://colormind.io/api/";
          
      const data = await fetch(url, {
        method: "POST", 
        body: JSON.stringify({model: "default"})
      });
      
      const response = await data.json();

      // Mappatura da RGB a HEX
      const formattedColor = response.result.map((rgbArray: any) => {
        const r = rgbArray[0];
        const g = rgbArray[1];
        const b = rgbArray[2];
        const hexString = rgbToHex(r, g, b);

        return {
          hex: hexString,
          isLocked: false
        };
      });

      // Logica del Lucchetto
      const finalColors = formattedColor.map((nuovoColore: any, index: number) => {
        // Controllo di sicurezza: color esiste?
        const vecchioColore = color && color[index];

        if (vecchioColore && vecchioColore.isLocked) {
           return vecchioColore;
        } else {
           return nuovoColore;
        }
      });

      setColor(finalColors);
      // --- FINE ZONA PROTETTA ---

    } catch (error) {
      // Se qualcosa si rompe nel blocco 'try', finisci qui
      console.error("Errore API:", error);
      alert("C'è stato un problema con l'API dei colori.");
      
    } finally {
      // 2. SPEGNI IL CARICAMENTO
      // Questo viene eseguito SEMPRE, sia se va bene, sia se va male.
      setLoading(false);
    }
  };

  const toggleFunction = (index) => {
    const nuoviColori = [...(color || [])]

    nuoviColori[index].isLocked = !nuoviColori[index].isLocked;

    setColor(nuoviColori)

  }

  return (
    <>
      <div id="Padre">
        <h1>Benvenuto nella ColorAPI</h1>
        <div id="palette">
        
          {color?.map((item, index) => (
          <div style={{textAlign: "center"}}>
            <h3>{item.hex}</h3>
          <div onClick={() => toggleFunction(index)} key={index} style={{backgroundColor: item.hex, width: "100px", height: "50px", alignContent: "center", textAlign: "center"}}></div> 
          <button onClick={() => toggleFunction(index)}>{item.isLocked ? <LockOutlined style={{color: "red"}}/> : <UnlockOutlined />}</button>
          </div>))}
        </div>
        <div>
          <Button loading={loading} onClick={fetchColors} style={{marginTop: "15px"}} variant="solid" color="red">{loading ? "Loading...." : "Genera Palette"}</Button>
        </div>
      </div>
    </>
  )
}

