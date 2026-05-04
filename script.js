const dadosCilindros = {
    "01P": { p: 1.700, v: 1001 }, "02P": { p: 1.778, v: 1026 }, "03P": { p: 1.872, v: 1032 }, "04P": { p: 1.904, v: 1018 }, "05P": { p: 1.872, v: 997 }, "06P": { p: 1.980, v: 1010 }, "07P": { p: 1.832, v: 998 }, "08P": { p: 2.076, v: 980 }, "09P":{p:1.788, v: 1056},
    "01": { p: 4.123, v: 2082 }, "02": { p: 4.085, v: 2072 }, "03": { p: 4.013, v: 2071 }, "04": { p: 4.342, v: 2074 }, "05": { p: 4.202, v: 2064 }, "06": { p: 4.260, v: 2095 }, "07": { p: 4.212, v: 2063 }, "08": { p: 4.173, v: 2076 }, "09": { p: 4.036, v: 2063 }, "10": { p: 4.158, v: 2074 },
    "11": { p: 4.147, v: 2063 }, "12": { p: 4.016, v: 2088 }, "13": { p: 4.128, v: 2073 }, "14": { p: 4.184, v: 2083 }, "15": { p: 4.108, v: 2065 }, "16": { p: 4.272, v: 2066 }, "17": { p: 4.699, v: 2079 }, "18": { p: 5.464, v: 2079 }, "19": { p: 4.349, v: 2072 }, "20": { p: 4.630, v: 2086 },
    "21": { p: 4.218, v: 2083 }, "22": { p: 4.366, v: 2084 }, "23": { p: 4.142, v: 2080 }, "24": { p: 4.152, v: 2088 }, "25": { p: 4.154, v: 2090 }, "26": { p: 4.239, v: 2070 }, "27": { p: 4.246, v: 2066 }, "28": { p: 4.236, v: 2070 }, "29": { p: 4.173, v: 2086 }, "30": { p: 4.329, v: 2063 },
    "31": { p: 4.446, v: 2069 }, "32": { p: 4.331, v: 2064 }, "33": { p: 4.196, v: 2091 }, "34": { p: 4.264, v: 2068 }, "35": { p: 4.408, v: 2072 }, "36": { p: 4.290, v: 2078 }, "37": { p: 4.058, v: 2070 }, "38": { p: 4.164, v: 2077 }, "39": { p: 4.286, v: 2068 }, "40": { p: 4.130, v: 2080 },
    "41": { p: 4.224, v: 2077 }, "42": { p: 4.270, v: 2080 }, "43": { p: 4.016, v: 2051 }, "44": { p: 4.136, v: 2078 }, "45": { p: 4.230, v: 2080 }, "46": { p: 4.428, v: 2069 }, "47": { p: 4.232, v: 2072 }, "48": { p: 4.164, v: 2080 }, "49": { p: 4.110, v: 2066 }, "50": { p: 4.262, v: 2063 }, "51": { p: 4.260, v: 2078 },
    "52": { p: 4.210, v: 2070 }, "53": { p: 4.396, v: 2073 }, "54": { p: 4.184, v: 2080 }, "55": { p: 4.254, v: 2072 }, "56": { p: 4.322, v: 2075 }, "57": { p: 4.274, v: 2074 }, "58": { p: 4.092, v: 2070 }, "59": { p: 4.626, v: 2063 }, "60": { p: 4.034, v: 2069 },
    "61": { p: 4.764, v: 2064 }, "62": { p: 5.670, v: 2066 }, "63": { p: 4.304, v: 2082 }, "64": { p: 4.244, v: 2101 }, "65": { p: 4.072, v: 2071 }, "66": { p: 4.312, v: 2081 }, "67": { p: 5.008, v: 2091 }, "68": { p: 4.140, v: 2076 }, "69": { p: 4.420, v: 2070 }, "70": { p: 4.106, v: 2079 },
    "71": { p: 3.944, v: 2010 }, "72": { p: 4.016, v: 2083 }, "73": { p: 4.202, v: 2082 }, "74": { p: 4.206, v: 2068 }, "75": { p: 5.648, v: 2070 }, "76": { p: 4.320, v: 2078 }, "77": { p: 4.202, v: 2064 }, "78": { p: 4.230, v: 2077 }, "79": { p: 4.148, v: 2086 }, "80": { p: 4.172, v: 2087 },
    "81": { p: 4.086, v: 2079 }, "82": { p: 4.124, v: 2074 }, "83": { p: 4.110, v: 2083 }, "84": { p: 4.102, v: 2074 }, "85": { p: 4.142, v: 2083 }, "86": { p: 4.112, v: 2081 }, "87": { p: 4.132, v: 2081 }, "88": { p: 4.104, v: 2074 }, "89": { p: 4.090, v: 2087 }, "90": { p: 4.104, v: 2083 },
    "91": { p: 3.942, v: 2087 }, "92": { p: 4.066, v: 2066 }, "93": { p: 4.143, v: 2076 }, "94": { p: 4.200, v: 2080 }, "95": { p: 4.206, v: 2063 }, "96": { p: 4.626, v: 2064 },
    "100": { p: 4.180, v: 2080 }, "101": { p: 4.180, v: 2084 }, "102": { p: 4.196, v: 2079 }, "103": { p: 4.171, v: 2074 }, "104": { p: 4.187, v: 2081 }, "105": { p: 4.181, v: 2086 }, "106": { p: 4.204, v: 2064 }, "107": { p: 4.013, v: 2071 }, "108": { p: 4.176, v: 2088 }, "109": { p: 4.190, v: 2079 }, "110": { p: 4.190, v: 2082 },
    "S24": { p: 4.132, v: 2077 }, "S213": { p: 4.202, v: 2066 }, "S03": { p: 4.072, v: 2086 }, "S90": { p: 4.136, v: 2084 }, "S15": { p: 4.256, v: 2100 }, "S111": { p: 3.997, v: 2072 }, "S11": { p: 4.184, v: 2080 }, "S02": { p: 4.122, v: 2082 }
};

// Converte texto para número substituindo vírgula por ponto
function parseNum(valor) {
    let limpo = valor.toString().replace(',', '.');
    return parseFloat(limpo) || 0;
}

function buscarCilindro() {
    const id = document.getElementById('numCilindro').value.trim().toUpperCase();
    const status = document.getElementById('statusCilindro');
    const campoPesoC = document.getElementById('pesoCilindro');
    const campoVol = document.getElementById('volume');

    if (dadosCilindros[id]) {
        campoPesoC.value = dadosCilindros[id].p.toFixed(3);
        campoVol.value = dadosCilindros[id].v;
        
        status.innerText = "✅ Dados carregados";
        status.style.color = "green";
        campoPesoC.readOnly = true;
        campoVol.readOnly = true;
    } else {
        status.innerText = id === "" ? "" : "❌ Não encontrado";
        status.style.color = "red";
        campoPesoC.readOnly = false;
        campoVol.readOnly = false;
    }
    calcular(); 
}

function calcular() {
    const umidade = parseNum(document.getElementById('umidade').value);
    const pesoTotal = parseNum(document.getElementById('peso').value);
    const pesoCilindro = parseNum(document.getElementById('pesoCilindro').value);
    const volume = parseNum(document.getElementById('volume').value);

    const pesoMaterial = pesoTotal - pesoCilindro;
    
    let densidadeUmida = 0;
    if (volume > 0 && pesoMaterial > 0) {
        densidadeUmida = (pesoMaterial * 1000) / volume;
    }

    let densidadeSeca = 0;
    if (densidadeUmida > 0) {
        densidadeSeca = densidadeUmida / (1 + (umidade / 100));
    }

    document.getElementById('resPesoMaterial').innerText = pesoMaterial.toFixed(3);
    document.getElementById('resDensidadeUmida').innerText = densidadeUmida.toFixed(3);
    document.getElementById('resDensidadeConvertida').innerText = densidadeSeca.toFixed(3);
}
