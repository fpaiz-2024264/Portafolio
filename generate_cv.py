from pathlib import Path

out = Path('public/cv.pdf')
out.parent.mkdir(exist_ok=True)

lines = [
    'Franklin Stev Paiz Chávez',
    'Desarrollador Web Full Stack',
    '',
    'Soy estudiante de Perito en Informática en Fundación Kinal, con interés en desarrollo web,',
    'aplicaciones Full Stack y soluciones tecnológicas útiles y escalables.',
    '',
    'Contacto',
    'Email: stev.paiz@gmail.com',
    'Teléfono: +502 4143-0307',
    'Ubicación: Ciudad Quetzal, Guatemala',
    '',
    'Experiencia',
    '- Desarrollo de proyectos académicos Full Stack con React, Node.js, Express y MongoDB.',
    '- Participación en actividades de responsabilidad, organización y resolución de problemas.',
    '',
    'Educación',
    '- Perito en Informática - Fundación Kinal (2024 - 2026)',
    '',
    'Habilidades',
    '- Frontend: HTML, CSS, JavaScript, React',
    '- Backend: Node.js, Express',
    '- Bases de datos: MongoDB, MySQL, SQL Server',
    '- Herramientas: Git, Postman, Docker, JWT',
    '',
    'Proyectos destacados',
    '- Sistema Bancario',
    '- Sistema Restaurante',
    '- API Eventos',
    '- Portafolio Web',
]


def escape_pdf_text(text: str) -> str:
    return text.replace('\\', '\\\\').replace('(', '\\(').replace(')', '\\)')

content_lines = []
start_y = 760
line_gap = 14
current_y = start_y
for line in lines:
    if line == '':
        current_y -= line_gap
        continue
    content_lines.append(f'BT /F1 11 Tf 72 {current_y} Td ({escape_pdf_text(line)}) Tj ET')
    current_y -= line_gap

content = '\n'.join(content_lines)
content_bytes = content.encode('latin-1')

obj1 = b'1 0 obj\n<< /Type /Catalog /Pages 2 0 R >>\nendobj\n'
obj2 = b'2 0 obj\n<< /Type /Pages /Kids [3 0 R] /Count 1 >>\nendobj\n'
obj3 = b'3 0 obj\n<< /Type /Page /Parent 2 0 R /MediaBox [0 0 612 792] /Contents 4 0 R /Resources << /Font << /F1 5 0 R >> >> >>\nendobj\n'
obj4 = b'4 0 obj\n<< /Length ' + str(len(content_bytes)).encode('ascii') + b' >>\nstream\n' + content_bytes + b'\nendstream\nendobj\n'
obj5 = b'5 0 obj\n<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica >>\nendobj\n'

objects = [obj1, obj2, obj3, obj4, obj5]

pdf = b'%PDF-1.4\n'
offsets = [0]
for obj in objects:
    offsets.append(len(pdf))
    pdf += obj

xref_start = len(pdf)
pdf += b'xref\n0 6\n'
pdf += b'0000000000 65535 f \n'
for offset in offsets[1:]:
    pdf += f'{offset:010d} 00000 n \n'.encode('ascii')

pdf += b'trailer\n<< /Size 6 /Root 1 0 R >>\n'
pdf += f'startxref\n{xref_start}\n%%EOF\n'.encode('ascii')

out.write_bytes(pdf)
print(f'CV PDF generado correctamente en {out.resolve()}')
