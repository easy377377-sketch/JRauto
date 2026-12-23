insert into services (name, description, icon, sort)
select * from (values
('Mudança de óleo e filtros', 'Substituição do óleo do motor e dos filtros, de acordo com o seu veículo.', 'oil', 10),
('Líquido de refrigeração', 'Substituição do líquido de refrigeração do motor.', 'coolant', 20),
('Líquido de travões', 'Substituição do líquido do sistema de travagem.', 'brakefluid', 30),
('Discos de travão', 'Substituição de discos de travão gastos ou danificados.', 'disc', 40),
('Pastilhas de travão', 'Substituição de pastilhas de travão.', 'pads', 50),
('Escovas limpa-vidros', 'Substituição de escovas para uma melhor visibilidade.', 'wiper', 60),
('Manutenção geral', 'Verificações e intervenções de manutenção do seu automóvel.', 'battery', 70),
('Diagnóstico básico', 'Primeira análise de avisos no painel e sintomas do veículo.', 'engine', 80),
('Outros serviços de mecânica', 'Descreva o que precisa. Realizados mediante disponibilidade.', 'tools', 90)
) as v(name, description, icon, sort)
where not exists (select 1 from services);
