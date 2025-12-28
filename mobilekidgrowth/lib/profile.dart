import 'package:flutter/material.dart';
import 'package:shared_preferences/shared_preferences.dart';
import 'package:http/http.dart' as http;
import 'dart:convert';
import 'dart:io';
import 'package:image_picker/image_picker.dart';

class ProfilePage extends StatefulWidget {
  final int userId;

  const ProfilePage({super.key, required this.userId});

  @override
  State<ProfilePage> createState() => _ProfilePageState();
}

class _ProfilePageState extends State<ProfilePage> {
  String username = "";
  String namaAnak = "";
  String tanggalLahir = "";
  String email = "";
  String? profileImageUrl;

  @override
  void initState() {
    super.initState();
    loadUserData();
    loadProfilePhoto();
  }

  // ===============================
  // LOAD DATA TEXT USER
  // ===============================
  Future<void> loadUserData() async {
    final prefs = await SharedPreferences.getInstance();

    setState(() {
      username = prefs.getString("username") ?? "-";
      namaAnak = prefs.getString("nama_anak") ?? "-";
      tanggalLahir =
          prefs.getString("tanggal_lahir_anak") ?? "-";
      email = prefs.getString("email") ?? "-";
    });
  }

  // ===============================
  // LOAD FOTO PROFIL
  // ===============================
  Future<void> loadProfilePhoto() async {
    final prefs = await SharedPreferences.getInstance();
    setState(() {
      profileImageUrl = prefs.getString("profile_photo");
    });
  }

  // ===============================
  // PILIH GAMBAR
  // ===============================
  Future<void> pickImage() async {
    final picker = ImagePicker();
    final picked =
        await picker.pickImage(source: ImageSource.gallery);

    if (picked == null) return;

    await uploadImageToServer(File(picked.path));
  }

  // ===============================
  // UPLOAD FOTO KE SERVER
  // ===============================
  Future<void> uploadImageToServer(File file) async {
    final url = Uri.parse(
        "http://172.20.10.3:5000/api/auth/mobile/upload_photo");

    final request = http.MultipartRequest("POST", url);
    request.fields["user_id"] = widget.userId.toString();
    request.files
        .add(await http.MultipartFile.fromPath("photo", file.path));

    final response = await request.send();
    final respStr = await response.stream.bytesToString();

    if (response.statusCode == 200) {
      final prefs = await SharedPreferences.getInstance();
      final imageUrl = jsonDecode(respStr)["image_url"];

      await prefs.setString("profile_photo", imageUrl);

      setState(() {
        profileImageUrl = imageUrl;
      });

      ScaffoldMessenger.of(context).showSnackBar(
        const SnackBar(
          content: Text("Foto berhasil diupload"),
          backgroundColor: Colors.green,
        ),
      );
    } else {
      ScaffoldMessenger.of(context).showSnackBar(
        const SnackBar(
          content: Text("Gagal upload foto!"),
          backgroundColor: Colors.red,
        ),
      );
    }
  }

  // ===============================
  // HAPUS FOTO PROFIL
  // ===============================
  Future<void> deletePhoto() async {
    final url = Uri.parse(
        "http://172.20.10.3:5000/api/auth/mobile/delete_photo");

    final request = http.Request("DELETE", url);
    request.headers["Content-Type"] = "application/json";
    request.body = jsonEncode({"user_id": widget.userId});

    final streamedResponse = await request.send();
    final response =
        await http.Response.fromStream(streamedResponse);

    if (response.statusCode == 200) {
      final prefs = await SharedPreferences.getInstance();
      await prefs.remove("profile_photo");

      setState(() {
        profileImageUrl = null;
      });

      ScaffoldMessenger.of(context).showSnackBar(
        const SnackBar(
          content: Text("Foto berhasil dihapus"),
          backgroundColor: Colors.green,
        ),
      );
    } else {
      ScaffoldMessenger.of(context).showSnackBar(
        const SnackBar(
          content: Text("Gagal menghapus foto!"),
          backgroundColor: Colors.red,
        ),
      );
    }
  }

  // ===============================
  // UPDATE KE SERVER
  // ===============================
  Future<bool> updateToServer(
      String key, String newValue) async {
    final url = Uri.parse(
        "http://172.20.10.3:5000/api/auth/mobile/update_profile");

    try {
      final response = await http.put(
        url,
        headers: {"Content-Type": "application/json"},
        body: jsonEncode({
          "user_id": widget.userId,
          "field": key,
          "value": newValue,
        }),
      );

      return response.statusCode == 200;
    } catch (e) {
      return false;
    }
  }

  // ===============================
  // EDIT FIELD POPUP
  // ===============================
  Future<void> editField(
      String title, String key, String currentValue) async {
    final controller =
        TextEditingController(text: currentValue);

    await showDialog(
      context: context,
      builder: (context) {
        return AlertDialog(
          title: Text("Edit $title"),
          content: TextField(
            controller: controller,
            decoration: InputDecoration(
              hintText: "Masukkan $title baru...",
              border: const OutlineInputBorder(),
            ),
          ),
          actions: [
            TextButton(
              onPressed: () => Navigator.pop(context),
              child: const Text("Batal"),
            ),
            ElevatedButton(
              onPressed: () async {
                final newValue = controller.text;

                final success =
                    await updateToServer(key, newValue);

                if (!success) {
                  ScaffoldMessenger.of(context).showSnackBar(
                    const SnackBar(
                      content:
                          Text("Gagal mengupdate data ke server!"),
                      backgroundColor: Colors.red,
                    ),
                  );
                  return;
                }

                final prefs =
                    await SharedPreferences.getInstance();
                await prefs.setString(key, newValue);

                setState(() {
                  if (key == "username") username = newValue;
                  if (key == "nama_anak") namaAnak = newValue;
                  if (key == "tanggal_lahir_anak") {
                    tanggalLahir = newValue;
                  }
                  if (key == "email") email = newValue;
                });

                ScaffoldMessenger.of(context).showSnackBar(
                  const SnackBar(
                    content: Text("Berhasil memperbarui data!"),
                    backgroundColor: Colors.green,
                  ),
                );

                Navigator.pop(context);
              },
              child: const Text("Simpan"),
            ),
          ],
        );
      },
    );
  }

  // ===============================
  // CARD ITEM
  // ===============================
  Widget buildProfileItem(
    String label,
    String value,
    IconData icon,
    VoidCallback onEdit,
  ) {
    return Container(
      margin: const EdgeInsets.only(bottom: 12),
      child: Card(
        elevation: 3,
        shape: RoundedRectangleBorder(
            borderRadius: BorderRadius.circular(12)),
        child: ListTile(
          leading: Icon(icon, color: Colors.green),
          title: Text(label,
              style:
                  const TextStyle(fontWeight: FontWeight.bold)),
          subtitle: Text(value),
          trailing: IconButton(
            icon:
                const Icon(Icons.edit, color: Colors.blueAccent),
            onPressed: onEdit,
          ),
        ),
      ),
    );
  }

  // ===============================
  // BUILD UI
  // ===============================
  @override
  Widget build(BuildContext context) {
    ImageProvider<Object>? img;
    if (profileImageUrl != null) {
      img = NetworkImage(profileImageUrl!);
    }

    return Scaffold(
      backgroundColor: const Color(0xFFF3FCE4),
      appBar: AppBar(
        backgroundColor: const Color(0xFFBDE07F),
        title: const Text(
          "Profil Akun",
          style: TextStyle(fontWeight: FontWeight.bold),
        ),
      ),
      body: SingleChildScrollView(
        padding: const EdgeInsets.all(20),
        child: Column(
          children: [
            CircleAvatar(
              radius: 50,
              backgroundImage: img,
              child: img == null
                  ? const Icon(Icons.person,
                      size: 60, color: Colors.white)
                  : null,
            ),
            const SizedBox(height: 10),
            Row(
              mainAxisAlignment: MainAxisAlignment.center,
              children: [
                TextButton(
                  onPressed: pickImage,
                  child: const Text("Upload Foto"),
                ),
                const SizedBox(width: 20),
                TextButton(
                  onPressed: deletePhoto,
                  child: const Text(
                    "Hapus Foto",
                    style: TextStyle(color: Colors.red),
                  ),
                ),
              ],
            ),
            const SizedBox(height: 20),
            buildProfileItem(
                "Username", username, Icons.person,
                () => editField("Username", "username", username)),
            buildProfileItem(
                "Nama Anak", namaAnak, Icons.child_care,
                () => editField("Nama Anak", "nama_anak", namaAnak)),
            buildProfileItem(
                "Tanggal Lahir Anak",
                tanggalLahir,
                Icons.cake,
                () => editField(
                    "Tanggal Lahir Anak",
                    "tanggal_lahir_anak",
                    tanggalLahir)),
            buildProfileItem(
                "Email", email, Icons.email,
                () => editField("Email", "email", email)),
          ],
        ),
      ),
    );
  }
}
