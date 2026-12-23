exports.info = (req, res) => {
  res.json({ projeto: "ficha2", estado: "ok" });
};

exports.bemvindo = (req, res) => {
  const nome = req.query.nome || "visitante";
  res.send(`Bem-vindo, ${nome}`);
};

exports.soma = (req, res) => {
  const valor1 = Number(req.query.valor1) || 0;
  const valor2 = Number(req.query.valor2) || 0;
  res.json({ resultado: valor1 + valor2 });
};