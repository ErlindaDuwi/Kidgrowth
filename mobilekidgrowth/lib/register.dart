import 'package:flutter/material.dart';
import 'package:http/http.dart' as http;
import 'dart:convert';

class RegisterPage extends StatefulWidget {
  const RegisterPage({super.key});

  @override
  State<RegisterPage> createState() => _RegisterPageState();
}

class _RegisterPageState extends State<RegisterPage> {
  final TextEditingController usernameController = TextEditingController();
  final TextEditingController namaAnakController = TextEditingController();
  final TextEditingController tanggalLahirController = TextEditingController();
  final TextEditingController emailController = TextEditingController();
  final TextEditingController passwordController = TextEditingController();

  bool isLoading = false;

  // ============================
  // 🚀 FUNGSI REGISTER API
  // ============================
  Future<void> registerUser() async {
    final username = usernameController.text.trim();
    final namaAnak = namaAnakController.text.trim();
    final tanggalLahir = tanggalLahirController.text.trim();
    final email = emailController.text.trim();
    final password = passwordController.text.trim();

    if (username.isEmpty ||
        namaAnak.isEmpty ||
        tanggalLahir.isEmpty ||
        email.isEmpty ||
        password.isEmpty) 
    {
      ScaffoldMessenger.of(context).showSnackBar(
        const SnackBar(
          content: Text("Semua field wajib diisi!"),
          backgroundColor: Colors.red,
        ),
      );
      return;
    }

    setState(() => isLoading = true);

    final url = Uri.parse("http://172.20.10.3:5000/api/auth/mobile/register");

    try {
      final response = await http.post(
        url,
        headers: {"Content-Type": "application/json"},
        body: jsonEncode({
          "username": username,
          "nama_anak": namaAnak,
          "tanggal_lahir_anak": tanggalLahir,
          "email": email,
          "password": password,
        }),
      );

      final data = jsonDecode(response.body);

      if (response.statusCode == 201) {
        ScaffoldMessenger.of(context).showSnackBar(
          SnackBar(
            content: Text(data["message"] ?? "Registrasi berhasil"),
            backgroundColor: Colors.green,
          ),
        );

        Future.delayed(const Duration(seconds: 1), () {
          Navigator.pushReplacementNamed(context, "/login");
        });
      } else {
        ScaffoldMessenger.of(context).showSnackBar(
          SnackBar(
            content: Text(data["message"] ?? "Registrasi gagal"),
            backgroundColor: Colors.red,
          ),
        );
      }
    } catch (e) {
      ScaffoldMessenger.of(context).showSnackBar(
        const SnackBar(
          content: Text("Gagal menghubungi server"),
          backgroundColor: Colors.red,
        ),
      );
    } finally {
      setState(() => isLoading = false);
    }
  }

  @override
  Widget build(BuildContext context) {
    return Scaffold(
      body: Container(
        width: double.infinity,
        height: double.infinity,

        // ============================
        // 🔥 BACKGROUND TANPA GRADIENT
        // ============================
        color: const Color.fromARGB(255, 219, 240, 185),

        child: SingleChildScrollView(
          padding: const EdgeInsets.symmetric(horizontal: 30, vertical: 120),
          child: Column(
            crossAxisAlignment: CrossAxisAlignment.center,
            children: [
              const Text(
                "Register",
                style: TextStyle(
                  fontSize: 28,
                  fontWeight: FontWeight.bold,
                  color: Color(0xFF0F620C),
                ),
              ),

              const SizedBox(height: 40),

              _buildInputField(
                controller: usernameController,
                icon: Icons.person,
                hint: "Username",
              ),
              const SizedBox(height: 15),

              _buildInputField(
                controller: namaAnakController,
                icon: Icons.child_care,
                hint: "Nama Anak",
              ),
              const SizedBox(height: 15),

              _buildInputField(
                controller: tanggalLahirController,
                icon: Icons.calendar_today,
                hint: "dd/MM/yyyy",
              ),
              const SizedBox(height: 15),

              _buildInputField(
                controller: emailController,
                icon: Icons.email,
                hint: "Email",
              ),
              const SizedBox(height: 15),

              _buildInputField(
                controller: passwordController,
                icon: Icons.lock,
                hint: "Password",
                obscureText: true,
              ),

              const SizedBox(height: 30),

              SizedBox(
                width: double.infinity,
                height: 45,
                child: ElevatedButton(
                  onPressed: isLoading ? null : registerUser,
                  style: ElevatedButton.styleFrom(
                    backgroundColor: const Color(0xFF8BC34A), // warna login
                    foregroundColor: Colors.white,
                    shape: RoundedRectangleBorder(
                      borderRadius: BorderRadius.circular(10),
                    ),
                  ),
                  child: isLoading
                      ? const CircularProgressIndicator(color: Colors.white)
                      : const Text(
                          "Create Account",
                          style: TextStyle(
                            fontSize: 16,
                            fontWeight: FontWeight.bold,
                          ),
                        ),
                ),
              ),

              const SizedBox(height: 18),

              GestureDetector(
                onTap: () {
                  Navigator.pushNamed(context, '/login');
                },
                child: const Text(
                  "Sudah punya account? Login sekarang!",
                  style: TextStyle(
                    fontSize: 14,
                    color: Color(0xFF0F620C),
                    decoration: TextDecoration.underline,
                  ),
                ),
              ),

              const SizedBox(height: 30),
            ],
          ),
        ),
      ),
    );
  }

  // ============================
  // 🔥 INPUT FIELD
  // ============================
  Widget _buildInputField({
    required TextEditingController controller,
    required IconData icon,
    required String hint,
    bool obscureText = false,
  }) {
    return Container(
      decoration: BoxDecoration(
        color: Colors.white,
        borderRadius: BorderRadius.circular(10),
      ),
      child: TextField(
        controller: controller,
        obscureText: obscureText,
        decoration: InputDecoration(
          prefixIcon: Icon(icon),
          hintText: hint,
          border: InputBorder.none,
          contentPadding: const EdgeInsets.symmetric(
              horizontal: 15, vertical: 14),
        ),
      ),
    );
  }
}
