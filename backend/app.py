from flask import Flask, request, jsonify, session, send_from_directory, send_file
from flask_cors import CORS
import pymysql
import bcrypt
import os
from datetime import datetime, time, timedelta
from werkzeug.utils import secure_filename
from functools import wraps
from reportlab.lib import colors
from reportlab.lib.pagesizes import letter
from reportlab.platypus import SimpleDocTemplate, Paragraph, Spacer, Table, TableStyle
from reportlab.lib.styles import getSampleStyleSheet
import io
import math
import logging
from dotenv import load_dotenv
from reportlab.platypus import SimpleDocTemplate, Paragraph, Spacer, Table, TableStyle
from reportlab.lib.styles import getSampleStyleSheet
import io

# Load environment variables
load_dotenv()

# Setup logging
logging.basicConfig(
    filename='app.log',
    level=logging.INFO,
    format='%(asctime)s - %(levelname)s - %(message)s'
)
logger = logging.getLogger(__name__)

app = Flask(__name__)
app.secret_key = os.getenv('SECRET_KEY', 'fallback-secret-key')
CORS(app, supports_credentials=True, origins=['http://localhost:3000', 'http://localhost:5173'])

# Database config from env
DB_CONFIG = {
    'host': os.getenv('DB_HOST', 'localhost'),
    'user': os.getenv('DB_USER', 'root'),
    'password': os.getenv('DB_PASSWORD', 'admin'),
    'database': os.getenv('DB_NAME', 'construction_erp'),
    'cursorclass': pymysql.cursors.DictCursor
}

# Upload folders
UPLOAD_FOLDER = os.path.join(os.path.dirname(__file__), 'uploads')
TASK_PROOF_FOLDER = os.path.join(UPLOAD_FOLDER, 'task_proofs')
os.makedirs(TASK_PROOF_FOLDER, exist_ok=True)

ALLOWED_EXTENSIONS = {'png', 'jpg', 'jpeg', 'gif'}
MAX_DISTANCE = 500  # meters

def get_db():
    return pymysql.connect(**DB_CONFIG)

def allowed_file(filename):
    return '.' in filename and filename.rsplit('.', 1)[1].lower() in ALLOWED_EXTENSIONS

def calculate_distance(lat1, lon1, lat2, lon2):
    R = 6371000
    phi1 = math.radians(lat1)
    phi2 = math.radians(lat2)
    delta_phi = math.radians(lat2 - lat1)
    delta_lambda = math.radians(lon2 - lon1)
    a = math.sin(delta_phi/2)**2 + math.cos(phi1) * math.cos(phi2) * math.sin(delta_lambda/2)**2
    c = 2 * math.atan2(math.sqrt(a), math.sqrt(1-a))
    return round(R * c, 2)

def serialize_datetime(obj):
    """Convert datetime/date/time/timedelta objects to strings"""
    if isinstance(obj, datetime):
        return obj.strftime('%Y-%m-%d %H:%M:%S')
    elif isinstance(obj, time):
        return obj.strftime('%H:%M:%S')
    elif isinstance(obj, timedelta):
        # Convert timedelta to HH:MM:SS format
        total_seconds = int(obj.total_seconds())
        hours = total_seconds // 3600
        minutes = (total_seconds % 3600) // 60
        seconds = total_seconds % 60
        return f"{hours:02d}:{minutes:02d}:{seconds:02d}"
    return obj

def serialize_record(record):
    """Serialize a database record for JSON response"""
    if not record:
        return None
    serialized = {}
    for key, value in record.items():
        serialized[key] = serialize_datetime(value)
    return serialized

def serialize_records(records):
    """Serialize a list of records or a single record."""
    if records is None:
        return None
    if isinstance(records, list):
        return [serialize_record(r) for r in records]
    if isinstance(records, dict):
        return serialize_record(records)
    return records

def sanitize_string(value, max_length=None):
    """Basic sanitization: ensure string, strip, and truncate to max_length if provided."""
    if value is None:
        return ''
    s = str(value).strip()
    if max_length:
        return s[:max_length]
    return s

def validate_input(data, required_fields):
    """Validate required fields in input data"""
    if not data:
        return False, "No data provided"
    
    missing = [field for field in required_fields if field not in data or not data[field]]
    if missing:
        return False, f"Missing required fields: {', '.join(missing)}"
    
    return True, None

def create_notification(user_id, title, message, type='info', related_id=None, related_type=None):
    """Create a notification for a user"""
    try:
        conn = get_db()
        cursor = conn.cursor()
        cursor.execute("""
            INSERT INTO notifications (user_id, title, message, type, related_id, related_type)
            VALUES (%s, %s, %s, %s, %s, %s)
        """, (user_id, title, message, type, related_id, related_type))
        conn.commit()
        cursor.close()
        conn.close()
    except Exception as e:
        logger.error(f"Create notification error: {str(e)}")

def login_required(f):
    @wraps(f)
    def decorated(*args, **kwargs):
        if 'user_id' not in session:
            return jsonify({'error': 'Authentication required'}), 401
        return f(*args, **kwargs)
    return decorated

def role_required(roles):
    def decorator(f):
        @wraps(f)
        def decorated(*args, **kwargs):
            if 'user_id' not in session:
                return jsonify({'error': 'Authentication required'}), 401
            if session.get('role') not in roles:
                return jsonify({'error': 'Insufficient permissions'}), 403
            return f(*args, **kwargs)
        return decorated
    return decorator

# ============================================
# AUTH ROUTES
# ============================================
@app.route('/api/auth/login', methods=['POST'])
def login():
    try:
        data = request.json
        valid, error = validate_input(data, ['username', 'password'])
        if not valid:
            return jsonify({'error': error}), 400
        
        username = sanitize_string(data['username'], 50)
        password = data['password']  # Don't sanitize password as it might affect hashing
        
        conn = get_db()
        cursor = conn.cursor()
        cursor.execute("SELECT * FROM users WHERE username = %s AND is_active = TRUE", (username,))
        user = cursor.fetchone()
        
        if user and bcrypt.checkpw(password.encode('utf-8'), user['password'].encode('utf-8')):
            cursor.execute("UPDATE users SET last_login = NOW() WHERE id = %s", (user['id'],))
            conn.commit()
            session['user_id'] = user['id']
            session['username'] = user['username']
            session['role'] = user['role']
            session['full_name'] = user['full_name']
            logger.info(f"User {user['username']} logged in successfully")
            cursor.close()
            conn.close()
            return jsonify({
                'success': True, 
                'user': {
                    'id': user['id'], 
                    'username': user['username'], 
                    'full_name': user['full_name'], 
                    'role': user['role'], 
                    'email': user['email']
                }
            })
        
        cursor.close()
        conn.close()
        logger.warning(f"Failed login attempt for username: {username}")
        return jsonify({'error': 'Invalid credentials'}), 401
    except Exception as e:
        logger.error(f"Login error: {str(e)}")
        return jsonify({'error': 'Internal server error'}), 500

@app.route('/api/auth/logout', methods=['POST'])
def logout():
    session.clear()
    return jsonify({'success': True})

@app.route('/api/auth/session', methods=['GET'])
def check_session():
    if 'user_id' in session:
        return jsonify({
            'authenticated': True, 
            'user': {
                'id': session['user_id'], 
                'username': session['username'], 
                'role': session['role'], 
                'full_name': session['full_name']
            }
        })
    return jsonify({'authenticated': False})

# ============================================
# PROJECT ROUTES
# ============================================
@app.route('/api/projects', methods=['GET'])
@login_required
def get_projects():
    conn = get_db()
    cursor = conn.cursor()
    query = """
        SELECT p.*, u.full_name as foreman_name,
        ROUND((p.spent / p.budget * 100), 2) as budget_percentage,
        DATEDIFF(p.deadline, CURDATE()) as days_remaining,
        COUNT(t.id) as total_tasks,
        SUM(CASE WHEN t.status = 'completed' THEN 1 ELSE 0 END) as completed_tasks,
        ROUND((SUM(CASE WHEN t.status = 'completed' THEN 1 ELSE 0 END) / NULLIF(COUNT(t.id), 0) * 100), 2) as progress_percentage
        FROM projects p
        LEFT JOIN users u ON p.foreman_id = u.id
        LEFT JOIN tasks t ON p.id = t.project_id
    """
    if session['role'] == 'foreman':
        query += " WHERE p.foreman_id = %s GROUP BY p.id"
        cursor.execute(query, (session['user_id'],))
    else:
        query += " GROUP BY p.id"
        cursor.execute(query)
    
    projects = cursor.fetchall()
    projects = serialize_records(projects)
    cursor.close()
    conn.close()
    return jsonify({'success': True, 'projects': projects})

@app.route('/api/projects', methods=['POST'])
@role_required(['manager'])
def create_project():
    try:
        data = request.json
        required_fields = ['name', 'location', 'site_latitude', 'site_longitude', 'budget', 'start_date', 'deadline']
        valid, error = validate_input(data, required_fields)
        if not valid:
            return jsonify({'error': error}), 400
        
        # Sanitize inputs
        name = sanitize_string(data['name'], 200)
        description = sanitize_string(data.get('description', ''), 1000)
        location = sanitize_string(data['location'], 255)
        
        conn = get_db()
        cursor = conn.cursor()
        cursor.execute("""
            INSERT INTO projects (name, description, location, site_latitude, site_longitude, budget, start_date, deadline, created_by, status)
            VALUES (%s, %s, %s, %s, %s, %s, %s, %s, %s, %s)
        """, (name, description, location, data['site_latitude'], data['site_longitude'], 
              data['budget'], data['start_date'], data['deadline'], session['user_id'], 'planning'))
        conn.commit()
        project_id = cursor.lastrowid
        logger.info(f"Project '{name}' created by user {session['username']}")
        cursor.close()
        conn.close()
        return jsonify({'success': True, 'project_id': project_id}), 201
    except Exception as e:
        logger.error(f"Create project error: {str(e)}")
        return jsonify({'error': 'Internal server error'}), 500

@app.route('/api/projects/<int:project_id>', methods=['PUT'])
@role_required(['manager'])
def update_project(project_id):
    data = request.json
    conn = get_db()
    cursor = conn.cursor()
    fields = []
    values = []
    for field in ['name', 'description', 'location', 'site_latitude', 'site_longitude', 'budget', 'start_date', 'deadline', 'status', 'foreman_id']:
        if field in data:
            fields.append(f"{field} = %s")
            values.append(data[field])
    values.append(project_id)
    cursor.execute(f"UPDATE projects SET {', '.join(fields)} WHERE id = %s", values)
    conn.commit()
    cursor.close()
    conn.close()
    return jsonify({'success': True})

@app.route('/api/projects/<int:project_id>', methods=['DELETE'])
@role_required(['manager'])
def delete_project(project_id):
    conn = get_db()
    cursor = conn.cursor()
    cursor.execute("DELETE FROM projects WHERE id = %s", (project_id,))
    conn.commit()
    cursor.close()
    conn.close()
    return jsonify({'success': True})

# ============================================
# TASK ROUTES
# ============================================
@app.route('/api/tasks', methods=['GET'])
@login_required
def get_tasks():
    conn = get_db()
    cursor = conn.cursor()
    query = """
        SELECT t.*, p.name as project_name, p.location as project_location, u.full_name as assigned_to_name
        FROM tasks t
        JOIN projects p ON t.project_id = p.id
        JOIN users u ON t.assigned_to = u.id
    """
    if session['role'] == 'foreman':
        query += " WHERE t.assigned_to = %s ORDER BY t.created_at DESC"
        cursor.execute(query, (session['user_id'],))
    else:
        query += " ORDER BY t.created_at DESC"
        cursor.execute(query)
    
    tasks = cursor.fetchall()
    tasks = serialize_records(tasks)
    cursor.close()
    conn.close()
    return jsonify({'success': True, 'tasks': tasks})

@app.route('/api/tasks', methods=['POST'])
@login_required
def create_task():
    data = request.json
    conn = get_db()
    cursor = conn.cursor()
    cursor.execute("""
        INSERT INTO tasks (project_id, title, description, priority, assigned_to, created_by, due_date, status)
        VALUES (%s, %s, %s, %s, %s, %s, %s, %s)
    """, (data['project_id'], data['title'], data.get('description', ''), data.get('priority', 'Medium'), 
          data['assigned_to'], session['user_id'], data.get('due_date'), 'pending'))
    conn.commit()
    task_id = cursor.lastrowid
    cursor.close()
    conn.close()
    return jsonify({'success': True, 'task_id': task_id}), 201

@app.route('/api/tasks/<int:task_id>', methods=['PUT'])
@login_required
def update_task(task_id):
    data = request.json
    conn = get_db()
    cursor = conn.cursor()
    fields = []
    values = []
    for field in ['title', 'description', 'priority', 'status', 'due_date']:
        if field in data:
            fields.append(f"{field} = %s")
            values.append(data[field])
    if data.get('status') == 'completed':
        fields.append("completed_at = NOW()")
    values.append(task_id)
    cursor.execute(f"UPDATE tasks SET {', '.join(fields)} WHERE id = %s", values)
    conn.commit()
    cursor.close()
    conn.close()
    return jsonify({'success': True})

@app.route('/api/tasks/<int:task_id>/upload-proof', methods=['POST'])
@role_required(['foreman'])
def upload_proof(task_id):
    if 'image' not in request.files:
        return jsonify({'error': 'No image'}), 400
    file = request.files['image']
    if file and allowed_file(file.filename):
        timestamp = datetime.now().strftime('%Y%m%d_%H%M%S')
        filename = secure_filename(f"task_{task_id}_{timestamp}.{file.filename.rsplit('.', 1)[1].lower()}")
        filepath = os.path.join(TASK_PROOF_FOLDER, filename)
        file.save(filepath)
        conn = get_db()
        cursor = conn.cursor()
        cursor.execute("UPDATE tasks SET proof_image_path = %s, image_uploaded_at = NOW() WHERE id = %s", (filename, task_id))
        conn.commit()
        cursor.close()
        conn.close()
        return jsonify({'success': True, 'filename': filename})
    return jsonify({'error': 'Invalid file'}), 400

@app.route('/api/uploads/task_proofs/<filename>')
def serve_proof(filename):
    return send_from_directory(TASK_PROOF_FOLDER, filename)

# ============================================
# MATERIAL ROUTES
# ============================================
@app.route('/api/materials', methods=['GET'])
@login_required
def get_materials():
    conn = get_db()
    cursor = conn.cursor()
    cursor.execute("SELECT * FROM materials ORDER BY name")
    materials = cursor.fetchall()
    cursor.close()
    conn.close()
    return jsonify({'success': True, 'materials': materials})

@app.route('/api/material-requests', methods=['GET'])
@login_required
def get_material_requests():
    conn = get_db()
    cursor = conn.cursor()
    query = """
        SELECT mr.*, m.name as material_name, m.unit as material_unit, p.name as project_name,
        u.full_name as requested_by_name, approver.full_name as approved_by_name
        FROM material_requests mr
        JOIN materials m ON mr.material_id = m.id
        JOIN projects p ON mr.project_id = p.id
        JOIN users u ON mr.requested_by = u.id
        LEFT JOIN users approver ON mr.approved_by = approver.id
    """
    if session['role'] == 'foreman':
        query += " WHERE mr.requested_by = %s ORDER BY mr.request_date DESC"
        cursor.execute(query, (session['user_id'],))
    else:
        query += " ORDER BY mr.request_date DESC"
        cursor.execute(query)
    
    requests = cursor.fetchall()
    requests = serialize_records(requests)
    cursor.close()
    conn.close()
    return jsonify({'success': True, 'material_requests': requests})

@app.route('/api/material-requests', methods=['POST'])
@role_required(['foreman'])
def create_material_request():
    data = request.json
    conn = get_db()
    cursor = conn.cursor()
    cursor.execute("""
        INSERT INTO material_requests (project_id, material_id, quantity, unit, requested_by, notes, status)
        VALUES (%s, %s, %s, %s, %s, %s, %s)
    """, (data['project_id'], data['material_id'], data['quantity'], data['unit'], session['user_id'], data.get('notes', ''), 'pending'))
    conn.commit()
    request_id = cursor.lastrowid
    cursor.close()
    conn.close()
    return jsonify({'success': True, 'request_id': request_id}), 201

@app.route('/api/material-requests/<int:request_id>/approve', methods=['PUT'])
@role_required(['manager'])
def approve_material(request_id):
    try:
        data = request.json
        valid, error = validate_input(data, ['status'])
        if not valid:
            return jsonify({'error': error}), 400
        
        status = data['status']
        rejection_reason = sanitize_string(data.get('rejection_reason', ''), 500) if status == 'rejected' else None
        
        if status == 'rejected' and not rejection_reason:
            return jsonify({'error': 'Rejection reason is required'}), 400
        
        conn = get_db()
        cursor = conn.cursor()
        
        # Get request details for notification
        cursor.execute("""
            SELECT mr.*, u.full_name as requester_name, p.name as project_name, m.name as material_name
            FROM material_requests mr
            JOIN users u ON mr.requested_by = u.id
            JOIN projects p ON mr.project_id = p.id
            JOIN materials m ON mr.material_id = m.id
            WHERE mr.id = %s
        """, (request_id,))
        request_details = cursor.fetchone()
        
        cursor.execute("""
            UPDATE material_requests SET status = %s, approved_by = %s, approved_date = NOW(), rejection_reason = %s
            WHERE id = %s
        """, (status, session['user_id'], rejection_reason, request_id))
        conn.commit()
        
        # Create notification
        if status == 'approved':
            create_notification(
                request_details['requested_by'],
                'Material Request Approved',
                f'Your material request for {request_details["material_name"]} on project "{request_details["project_name"]}" has been approved.',
                'success',
                request_id,
                'material_request'
            )
        elif status == 'rejected':
            create_notification(
                request_details['requested_by'],
                'Material Request Rejected',
                f'Your material request for {request_details["material_name"]} on project "{request_details["project_name"]}" has been rejected. Reason: {rejection_reason}',
                'error',
                request_id,
                'material_request'
            )
        
        logger.info(f"Material request {request_id} {status} by {session['username']}")
        cursor.close()
        conn.close()
        return jsonify({'success': True})
    except Exception as e:
        logger.error(f"Approve material error: {str(e)}")
        return jsonify({'error': 'Internal server error'}), 500

# ============================================
# ATTENDANCE ROUTES (FIXED)
# ============================================
@app.route('/api/attendance', methods=['GET'])
@login_required
def get_attendance():
    conn = get_db()
    cursor = conn.cursor()
    query = """
        SELECT a.*, u.full_name as user_name, p.name as project_name
        FROM attendance a
        JOIN users u ON a.user_id = u.id
        JOIN projects p ON a.project_id = p.id
    """
    if session['role'] == 'foreman':
        query += " WHERE a.user_id = %s ORDER BY a.date DESC"
        cursor.execute(query, (session['user_id'],))
    else:
        query += " ORDER BY a.date DESC"
        cursor.execute(query)
    
    records = cursor.fetchall()
    # CRITICAL FIX: Use serialize_records to handle timedelta conversion
    records = serialize_records(records)
    cursor.close()
    conn.close()
    return jsonify({'success': True, 'attendance': records})

@app.route('/api/attendance', methods=['POST'])
@role_required(['foreman'])
def file_attendance():
    data = request.json
    conn = get_db()
    cursor = conn.cursor()
    cursor.execute("SELECT site_latitude, site_longitude FROM projects WHERE id = %s", (data['project_id'],))
    project = cursor.fetchone()
    if not project:
        cursor.close()
        conn.close()
        return jsonify({'error': 'Project not found'}), 404
    
    distance = calculate_distance(float(data['latitude']), float(data['longitude']), 
                                   float(project['site_latitude']), float(project['site_longitude']))
    
    if distance > MAX_DISTANCE:
        cursor.close()
        conn.close()
        return jsonify({
            'error': 'You are too far from the construction site', 
            'distance': distance, 
            'max_allowed': MAX_DISTANCE
        }), 400
    
    cursor.execute("SELECT id FROM attendance WHERE user_id = %s AND project_id = %s AND date = %s", 
                   (session['user_id'], data['project_id'], data['date']))
    if cursor.fetchone():
        cursor.close()
        conn.close()
        return jsonify({'error': 'Attendance already filed for today'}), 400
    
    cursor.execute("""
        INSERT INTO attendance (user_id, project_id, date, status, gps_latitude, gps_longitude, distance_from_site, check_in_time, notes)
        VALUES (%s, %s, %s, %s, %s, %s, %s, %s, %s)
    """, (session['user_id'], data['project_id'], data['date'], data['status'], data['latitude'], data['longitude'], 
          distance, datetime.now().strftime('%H:%M:%S'), data.get('notes', '')))
    conn.commit()
    attendance_id = cursor.lastrowid
    cursor.close()
    conn.close()
    return jsonify({'success': True, 'attendance_id': attendance_id, 'distance': distance}), 201

# ============================================
# PAYMENT ROUTES
# ============================================
@app.route('/api/payments', methods=['GET'])
@login_required
def get_payments():
    conn = get_db()
    cursor = conn.cursor()
    query = """
        SELECT pay.*, u.full_name as foreman_name, p.name as project_name, approver.full_name as approved_by_name
        FROM payments pay
        JOIN users u ON pay.foreman_id = u.id
        JOIN projects p ON pay.project_id = p.id
        LEFT JOIN users approver ON pay.approved_by = approver.id
    """
    if session['role'] == 'foreman':
        query += " WHERE pay.foreman_id = %s ORDER BY pay.request_date DESC"
        cursor.execute(query, (session['user_id'],))
    else:
        query += " ORDER BY pay.request_date DESC"
        cursor.execute(query)
    
    payments = cursor.fetchall()
    payments = serialize_records(payments)
    cursor.close()
    conn.close()
    return jsonify({'success': True, 'payments': payments})

@app.route('/api/payments', methods=['POST'])
@role_required(['foreman'])
def create_payment_request():
    data = request.json
    conn = get_db()
    cursor = conn.cursor()
    cursor.execute("""
        INSERT INTO payments (foreman_id, project_id, amount, payment_type, requested_by, notes, status)
        VALUES (%s, %s, %s, %s, %s, %s, %s)
    """, (session['user_id'], data['project_id'], data['amount'], data['payment_type'], session['user_id'], data.get('notes', ''), 'pending'))
    conn.commit()
    payment_id = cursor.lastrowid
    cursor.close()
    conn.close()
    return jsonify({'success': True, 'payment_id': payment_id}), 201

@app.route('/api/payments/<int:payment_id>/approve', methods=['PUT'])
@role_required(['manager'])
def approve_payment(payment_id):
    try:
        data = request.json
        valid, error = validate_input(data, ['status'])
        if not valid:
            return jsonify({'error': error}), 400
        
        status = data['status']
        rejection_reason = sanitize_string(data.get('rejection_reason', ''), 500) if status == 'rejected' else None
        
        if status == 'rejected' and not rejection_reason:
            return jsonify({'error': 'Rejection reason is required'}), 400
        
        conn = get_db()
        cursor = conn.cursor()
        
        # Get payment details for notification
        cursor.execute("""
            SELECT pay.*, u.full_name as foreman_name, p.name as project_name
            FROM payments pay
            JOIN users u ON pay.foreman_id = u.id
            JOIN projects p ON pay.project_id = p.id
            WHERE pay.id = %s
        """, (payment_id,))
        payment_details = cursor.fetchone()
        
        cursor.execute("""
            UPDATE payments SET status = %s, approved_by = %s, approved_date = NOW(), rejection_reason = %s
            WHERE id = %s
        """, (status, session['user_id'], rejection_reason, payment_id))
        conn.commit()
        
        # Create notification
        if status == 'approved':
            create_notification(
                payment_details['foreman_id'],
                'Payment Request Approved',
                f'Your payment request of ${payment_details["amount"]} for project "{payment_details["project_name"]}" has been approved.',
                'success',
                payment_id,
                'payment'
            )
        elif status == 'rejected':
            create_notification(
                payment_details['foreman_id'],
                'Payment Request Rejected',
                f'Your payment request of ${payment_details["amount"]} for project "{payment_details["project_name"]}" has been rejected. Reason: {rejection_reason}',
                'error',
                payment_id,
                'payment'
            )
        
        logger.info(f"Payment request {payment_id} {status} by {session['username']}")
        cursor.close()
        conn.close()
        return jsonify({'success': True})
    except Exception as e:
        logger.error(f"Approve payment error: {str(e)}")
        return jsonify({'error': 'Internal server error'}), 500

# ============================================
# NOTIFICATIONS ROUTES
# ============================================
@app.route('/api/notifications', methods=['GET'])
@login_required
def get_notifications():
    try:
        conn = get_db()
        cursor = conn.cursor()
        cursor.execute("""
            SELECT * FROM notifications WHERE user_id = %s ORDER BY created_at DESC LIMIT 50
        """, (session['user_id'],))
        notifications = cursor.fetchall()
        cursor.close()
        conn.close()
        return jsonify({'success': True, 'notifications': serialize_records(notifications)})
    except Exception as e:
        logger.error(f"Get notifications error: {str(e)}")
        return jsonify({'error': 'Internal server error'}), 500

@app.route('/api/notifications/<int:notification_id>/read', methods=['PUT'])
@login_required
def mark_notification_read(notification_id):
    try:
        conn = get_db()
        cursor = conn.cursor()
        cursor.execute("""
            UPDATE notifications SET is_read = TRUE WHERE id = %s AND user_id = %s
        """, (notification_id, session['user_id']))
        conn.commit()
        cursor.close()
        conn.close()
        return jsonify({'success': True})
    except Exception as e:
        logger.error(f"Mark notification read error: {str(e)}")
        return jsonify({'error': 'Internal server error'}), 500

@app.route('/api/notifications/mark-all-read', methods=['PUT'])
@login_required
def mark_all_notifications_read():
    try:
        conn = get_db()
        cursor = conn.cursor()
        cursor.execute("""
            UPDATE notifications SET is_read = TRUE WHERE user_id = %s AND is_read = FALSE
        """, (session['user_id'],))
        conn.commit()
        cursor.close()
        conn.close()
        return jsonify({'success': True})
    except Exception as e:
        logger.error(f"Mark all notifications read error: {str(e)}")
        return jsonify({'error': 'Internal server error'}), 500
@app.route('/api/dashboard/stats', methods=['GET'])
@role_required(['manager'])
def get_stats():
    conn = get_db()
    cursor = conn.cursor()
    cursor.execute("SELECT * FROM manager_dashboard_stats")
    stats = cursor.fetchone()
    cursor.close()
    conn.close()
    return jsonify({'success': True, 'stats': stats})

@app.route('/api/foremen', methods=['GET'])
@role_required(['manager'])
def get_foremen():
    conn = get_db()
    cursor = conn.cursor()
    cursor.execute("SELECT id, username, full_name, email, phone FROM users WHERE role = 'foreman' AND is_active = TRUE ORDER BY full_name")
    foremen = cursor.fetchall()
    cursor.close()
    conn.close()
    return jsonify({'success': True, 'foremen': foremen})

# ============================================
# API DOCUMENTATION
# ============================================
@app.route('/api/docs', methods=['GET'])
def api_docs():
    docs = {
        "title": "Construction ERP API Documentation",
        "version": "1.0.0",
        "base_url": "http://localhost:5000/api",
        "authentication": {
            "description": "Session-based authentication. Login to get session cookie.",
            "login": {
                "endpoint": "POST /auth/login",
                "body": {"username": "string", "password": "string"}
            }
        },
        "endpoints": {
            "projects": {
                "GET /projects": "Get all projects (role-based)",
                "POST /projects": "Create project (manager only)",
                "PUT /projects/{id}": "Update project (manager only)",
                "DELETE /projects/{id}": "Delete project (manager only)"
            },
            "tasks": {
                "GET /tasks": "Get all tasks (role-based)",
                "POST /tasks": "Create task",
                "PUT /tasks/{id}": "Update task",
                "POST /tasks/{id}/upload-proof": "Upload task proof image (foreman only)"
            },
            "materials": {
                "GET /materials": "Get all materials",
                "GET /material-requests": "Get material requests (role-based)",
                "POST /material-requests": "Create material request (foreman only)",
                "PUT /material-requests/{id}/approve": "Approve/reject material request (manager only)"
            },
            "payments": {
                "GET /payments": "Get payment requests (role-based)",
                "POST /payments": "Create payment request (foreman only)",
                "PUT /payments/{id}/approve": "Approve/reject payment request (manager only)"
            },
            "attendance": {
                "GET /attendance": "Get attendance records (role-based)",
                "POST /attendance": "File attendance with GPS validation (foreman only)"
            },
            "notifications": {
                "GET /notifications": "Get user notifications",
                "PUT /notifications/{id}/read": "Mark notification as read",
                "PUT /notifications/mark-all-read": "Mark all notifications as read"
            },
            "reports": {
                "GET /reports/projects": "Generate projects PDF report (manager only)"
            }
        }
    }
    return jsonify(docs)
@app.route('/api/reports/projects', methods=['GET'])
@role_required(['manager'])
def generate_projects_report():
    try:
        conn = get_db()
        cursor = conn.cursor()
        cursor.execute("""
            SELECT p.*, u.full_name as foreman_name,
            ROUND((p.spent / p.budget * 100), 2) as budget_percentage,
            DATEDIFF(p.deadline, CURDATE()) as days_remaining,
            COUNT(t.id) as total_tasks,
            SUM(CASE WHEN t.status = 'completed' THEN 1 ELSE 0 END) as completed_tasks
            FROM projects p
            LEFT JOIN users u ON p.foreman_id = u.id
            LEFT JOIN tasks t ON p.id = t.project_id
            GROUP BY p.id ORDER BY p.created_at DESC
        """)
        projects = cursor.fetchall()
        cursor.close()
        conn.close()
        
        # Generate PDF
        buffer = io.BytesIO()
        doc = SimpleDocTemplate(buffer, pagesize=letter)
        styles = getSampleStyleSheet()
        elements = []
        
        # Title
        elements.append(Paragraph("Construction ERP - Projects Report", styles['Title']))
        elements.append(Spacer(1, 12))
        
        # Table data
        data = [['Project Name', 'Location', 'Status', 'Budget', 'Spent', 'Progress', 'Foreman']]
        for project in projects:
            data.append([
                project['name'],
                project['location'],
                project['status'].title(),
                f"${project['budget']:,.2f}",
                f"${project['spent']:,.2f}",
                f"{project.get('budget_percentage', 0)}%",
                project.get('foreman_name', 'Not Assigned')
            ])
        
        table = Table(data)
        table.setStyle(TableStyle([
            ('BACKGROUND', (0, 0), (-1, 0), colors.grey),
            ('TEXTCOLOR', (0, 0), (-1, 0), colors.whitesmoke),
            ('ALIGN', (0, 0), (-1, -1), 'CENTER'),
            ('FONTNAME', (0, 0), (-1, 0), 'Helvetica-Bold'),
            ('FONTSIZE', (0, 0), (-1, 0), 14),
            ('BOTTOMPADDING', (0, 0), (-1, 0), 12),
            ('BACKGROUND', (0, 1), (-1, -1), colors.beige),
            ('GRID', (0, 0), (-1, -1), 1, colors.black)
        ]))
        elements.append(table)
        
        doc.build(elements)
        buffer.seek(0)
        
        logger.info(f"Projects report generated by {session['username']}")
        return send_file(buffer, as_attachment=True, download_name='projects_report.pdf', mimetype='application/pdf')
    except Exception as e:
        logger.error(f"Generate projects report error: {str(e)}")
        return jsonify({'error': 'Internal server error'}), 500
if __name__ == '__main__':
    debug_mode = os.getenv('FLASK_ENV') == 'development'
    app.run(host='0.0.0.0', port=5000, debug=debug_mode)