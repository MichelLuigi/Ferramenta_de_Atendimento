// Função unificada de captura para todos os formulários
function captura(event) {
  event.preventDefault();
  let dados = [];

  // Captura radio PPPoE
  const rbValue = document.querySelector('input[name="rb1"]:checked')?.value;
  if(rbValue){
      dados.push("PPPoE Autenticado? " + rbValue);
  }

  // loop dos outros campos
  document.querySelectorAll("input, select, textarea").forEach(campo => {
    if(campo.name === "rb1") return; // ignora radio já tratado

    if ((campo.type === "checkbox" || campo.type === "radio") && campo.checked) {
        let label = document.querySelector("label[for='" + campo.id + "']");
        let nome = label ? label.innerText : campo.name;
        dados.push(nome + ": Sim");
    } else if (campo.tagName === "SELECT") {
        if (campo.value && campo.value !== "Selecione") {
            let label = campo.closest("div")?.querySelector("label");
            let nome = label ? label.innerText.replace(":", "") : campo.name;
            dados.push(nome + ": " + campo.value);
        }
    } else if (campo.type !== "checkbox" && campo.type !== "radio") {
        if (campo.value && campo.value.trim() !== "") {
            let label = campo.closest("div")?.querySelector("label");
            let nome = label ? label.innerText.replace(":", "") : campo.name;
            dados.push(nome + ": " + campo.value);
        }
    }
  });

  let textoFinal = dados.join("\n");
  if (textoFinal === "") textoFinal = "Nenhum dado preenchido.";

  document.getElementById("demo").innerText = textoFinal;

  var myModal = new bootstrap.Modal(document.getElementById("exampleModal"));
  myModal.show();
}

// --- Funções originais (preservadas) ---
window.onload = function() { 
  // Não vincular mais diretamente copyToClipboard ao primeiro botão
  // deixa comportamentos originais acessíveis via seus botões ou via script
};

function copyToClipboard() {
  var outputText = "";
  var firmwareAtualizado = document.querySelector('input[name="firmware"]:checked');
  var equipamentoReiniciado = document.querySelector('input[name="reiniciado"]:checked');
  var sinalFibra = document.querySelector('input[name="sinal-fibra"]') ? document.querySelector('input[name="sinal-fibra"]').value : "";
  var relato2 = document.querySelector('input[name="relato2"]') ? document.querySelector('input[name="relato2"]').value : "";
  var zteOutrosChecked = document.getElementById('zteOutros')?.checked || false;
  var hauweiChecked = document.getElementById('hauwei')?.checked || false;

  // canais...
  var redes24 = document.querySelector('select[name="redes24"]')?.value || "";
  var redes24Mhz = document.querySelector('select[name="redes24-mhz"]')?.value || "";
  var redes24novo = document.querySelector('select[name="redes24novo"]')?.value || "";
  var redes24_novo = document.querySelector('select[name="redes24-novo"]')?.value || "";
  var redes24Hauwei = document.querySelector('select[name="redes24-hauwei"]')?.value || "";
  var redes24MhzHauwei = document.querySelector('select[name="redes24-mhz-hauwei"]')?.value || "";
  var redes24novoHauwei = document.querySelector('select[name="redes24novo-hauwei"]')?.value || "";
  var redes24_novoHauwei = document.querySelector('select[name="redes24-novo-hauwei"]')?.value || "";
  var redes5G = document.querySelector('select[name="redes5G"]')?.value || "";
  var redes5GMhz = document.querySelector('select[name="redes5G-mhz"]')?.value || "";
  var redes5Gnovo = document.querySelector('select[name="redes5Gnovo"]')?.value || "";
  var redes5GMhznovo = document.querySelector('select[name="redes5GMhznovo"]')?.value || "";
  var redes5GHauwei = document.querySelector('select[name="redes5G-hauwei"]')?.value || "";
  var redes5GMhzHauwei = document.querySelector('select[name="redes5G-mhz-hauwei"]')?.value || "";
  var redes5GnovoHauwei = document.querySelector('select[name="redes5Gnovo-hauwei"]')?.value || "";
  var redes5GMhznovoHauwei = document.querySelector('select[name="redes5GMhznovo-hauwei"]')?.value || "";

  var upnp = document.querySelector('input[name="upnp"]:checked');
  var dns1 = document.querySelector('input[name="dns1"]')?.value || "";
  var dns1Novo = document.querySelector('input[name="dns1-novo"]')?.value || "";
  var dns2 = document.querySelector('input[name="dns2"]')?.value || "";
  var dns2Novo = document.querySelector('input[name="dns2-novo"]')?.value || "";
  var dns3 = document.querySelector('input[name="dns3"]')?.value || "";
  var dns3Novo = document.querySelector('input[name="dns3-novo"]')?.value || "";
  var resultadoTeste24G = document.getElementById('resultado24G')?.value || "";
  var resultadoTeste5G = document.getElementById('resultado5G')?.value || "";
  var resultadoTesteCabo = document.getElementById('resultadoCabo')?.value || "";

  var bandSteeringStatus = "";
  if (document.querySelector('input[name="bandsteringhabilitado"]:checked')) {
    bandSteeringStatus = "Habilitado Band Steering";
  } else if (document.querySelector('input[name="bandsteringdesabilitado"]:checked')) {
    bandSteeringStatus = "Desabilitado Band Steering";
  }

  function adicionarQuebraDeLinha() {
    if (outputText && !outputText.endsWith("\n\n")) {
      outputText += "\n";
    }
  }

  var relato = document.querySelector('input[name="relato"]')?.value || "";

  if (relato) { outputText += "> " + relato + "\n"; adicionarQuebraDeLinha(); }
  if (firmwareAtualizado) { outputText += "≡ Atualizado Firmware.\n"; }
  if (equipamentoReiniciado) { outputText += "≡ Reiniciado Equipamento.\n"; adicionarQuebraDeLinha(); }
  if (sinalFibra) { outputText += "~ Sinal da Fibra: " + sinalFibra + " dBm\n"; adicionarQuebraDeLinha(); }

  if (zteOutrosChecked && redes24 && redes24Mhz && redes24novo && redes24_novo) {
    outputText += "- Alterado Canais de Frequência:\n";
    outputText += " • 2.4 de " + redes24 + " em " + redes24Mhz + "Mhz para " + redes24novo + " em " + redes24_novo + " Mhz\n";
  }
  if (hauweiChecked && redes24Hauwei && redes24MhzHauwei && redes24novoHauwei && redes24_novoHauwei) {
    outputText += "- Alterado Canais de Frequência:\n";
    outputText += " • 2.4 de " + redes24Hauwei + " em " + redes24MhzHauwei + "Mhz para " + redes24novoHauwei + " em " + redes24_novoHauwei + " Mhz\n";
  }
  if (zteOutrosChecked && redes5G && redes5GMhz && redes5Gnovo && redes5GMhznovo) {
    outputText += " • 5G de " + redes5G + " em " + redes5GMhz + "Mhz para " + redes5Gnovo + " em " + redes5GMhznovo + " Mhz\n";
  }
  if (hauweiChecked && redes5GHauwei && redes5GMhzHauwei && redes5GnovoHauwei && redes5GMhznovoHauwei) {
    outputText += " • 5G de " + redes5GHauwei + " em " + redes5GMhzHauwei + "Mhz para " + redes5GnovoHauwei + " em " + redes5GMhznovoHauwei + " Mhz\n";
  }

  adicionarQuebraDeLinha();
  if (bandSteeringStatus) { outputText += "> " + bandSteeringStatus + ".\n"; }
  if (upnp) { outputText += "> Habilitado UPnP.\n"; adicionarQuebraDeLinha(); }

  if (dns1 && dns1Novo) { outputText += " > Alterado DNS Primário de " + dns1 + " para " + dns1Novo + "\n"; }
  else if (dns1Novo) { outputText += " > Aplicado DNS Primário para " + dns1Novo + "\n"; }
  if (dns2 && dns2Novo) { outputText += " > Alterado DNS Secundário de " + dns2 + " para " + dns2Novo + "\n"; }
  else if (dns2Novo) { outputText += " > Aplicado DNS Secundário para " + dns2Novo + "\n"; }
  if (dns3 && dns3Novo) { outputText += " > Alterado DNS Terciário de " + dns3 + " para " + dns3Novo + "\n"; }
  else if (dns3Novo) { outputText += " > Aplicado DNS Terciário para " + dns3Novo + "\n"; }

  adicionarQuebraDeLinha();
  if (resultadoTeste24G) { outputText += " » Resultado do Teste de Banda na Rede 2.4G: " + resultadoTeste24G + " Mb/s\n"; }
  if (resultadoTeste5G) { outputText += " » Resultado do Teste de Banda na Rede 5G: " + resultadoTeste5G + " Mb/s\n"; }
  if (resultadoTesteCabo) { outputText += " » Resultado do Teste de Banda via Cabo: " + resultadoTesteCabo + " Mb/s\n"; }

  adicionarQuebraDeLinha();
  if (relato2) { outputText += "> " + relato2 + "\n"; }

  outputText = outputText.trim();

  navigator.clipboard.writeText(outputText).then(function() {
    alert("Que a próxima seja transferência, Deus abençoe.");
  }, function(err) {
    alert("Erro ao copiar para a área de transferência: " + err);
  });
}

// Função para mostrar ou esconder DNS
function toggleDNSFields() {
  var isChecked = document.getElementById("dnscheck") ? document.getElementById("dnscheck").checked : false;
  var dnsFields = document.querySelector(".dns-fields");
  if (dnsFields) {
    dnsFields.style.display = isChecked ? "block" : "none";
  }
}

// Função Reset
function resetForm() {
  const formElements = document.querySelectorAll('input, select');
  formElements.forEach(element => {
    if (element.tagName === "SELECT") {
      element.selectedIndex = 0;
    } else if (element.type === "text" || element.type === "number" || element.tagName === "TEXTAREA") {
      element.value = "";
    } else if (element.type === "checkbox" || element.type === "radio") {
      element.checked = false;
    }
  });

  var resultado24 = document.getElementById('resultado24G'); if (resultado24) resultado24.value = '';
  var resultado5 = document.getElementById('resultado5G'); if (resultado5) resultado5.value = '';
  var resultadoCabo = document.getElementById('resultadoCabo'); if (resultadoCabo) resultadoCabo.value = '';
  var zte = document.getElementById('zte-outros'); if (zte) zte.style.display = 'none';
  var hauwei = document.getElementById('hauwei-outros'); if (hauwei) hauwei.style.display = 'none';
  var testResults = document.getElementById('testResults'); if (testResults) testResults.style.display = 'none';
  var dns = document.getElementById('dnscheck'); if (dns) dns.checked = false;
  toggleDNSFields();
  alert("Todos os dados do formulário foram apagados.");
}

// mostrar/hide opções ZTE/Hauwei
function mostrarOpcao(selecionado) {
  var zteCheck = document.getElementById('zteOutros');
  var hauweiCheck = document.getElementById('hauwei');
  if (selecionado === 'zteOutros') {
    if (hauweiCheck) hauweiCheck.checked = false;
  }
  if (selecionado === 'hauwei') {
    if (zteCheck) zteCheck.checked = false;
  }
  var zteDiv = document.getElementById('zte-outros');
  var hauweiDiv = document.getElementById('hauwei-outros');
  if (zteDiv) zteDiv.style.display = (zteCheck && zteCheck.checked) ? 'block' : 'none';
  if (hauweiDiv) hauweiDiv.style.display = (hauweiCheck && hauweiCheck.checked) ? 'block' : 'none';
}

// mostrar/ocultar campos de resultado do teste de banda
function mostrarTesteBanda() {
  var testeBandaCheckbox = document.getElementById('testeBandaCheckbox');
  var testResults = document.getElementById('testResults');
  if (testeBandaCheckbox && testResults) {
    testResults.style.display = testeBandaCheckbox.checked ? 'block' : 'none';
  }
}

// band steering mutually exclusive
function uncheckOther(checkbox) {
  if (checkbox.id === 'bandsteringhabilitado' && checkbox.checked) {
    var other = document.getElementById('bandsteringdesabilitado'); if (other) other.checked = false;
  } else if (checkbox.id === 'bandsteringdesabilitado' && checkbox.checked) {
    var other = document.getElementById('bandsteringhabilitado'); if (other) other.checked = false;
  }
}

// add listeners (se for necessário)
var dnsEl = document.getElementById("dnscheck"); if (dnsEl) dnsEl.addEventListener("click", toggleDNSFields);
var testeBandaEl = document.getElementById("testeBandaCheckbox"); if (testeBandaEl) testeBandaEl.addEventListener('change', mostrarTesteBanda);
mostrarTesteBanda();
