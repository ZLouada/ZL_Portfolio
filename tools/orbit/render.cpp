#include <cmath>
#include <cstdlib>
#include <epoxy/egl.h>
#include <epoxy/gl.h>
#include <fstream>
#include <iostream>
#include <sstream>
#include <vector>
using namespace std;
void check(bool success, const char *error) {
  if (!success) {
    cerr << error << endl;
    exit(1);
  }
}
GLuint compile(GLenum type, const char *file) {
  ifstream src(file);
  stringstream code;
  code << src.rdbuf();
  string s = code.str();
  auto ptr = s.c_str();
  auto shader = glCreateShader(type);
  glShaderSource(shader, 1, &ptr, nullptr);
  glCompileShader(shader);
  int ok;
  glGetShaderiv(shader, GL_COMPILE_STATUS, &ok);
  if (!ok) {
    char log[2048];
    glGetShaderInfoLog(shader, sizeof(log), nullptr, log);
    cerr << log << endl;
    exit(1);
  }
  return shader;
}
int main(int argc, char **argv) {
  if (argc < 6)
    return 1;
  int w = atoi(argv[1]), h = atoi(argv[2]), start = atoi(argv[3]),
      step = atoi(argv[4]), frames = atoi(argv[5]);
  auto d = eglGetDisplay(EGL_DEFAULT_DISPLAY);
  check(eglInitialize(d, nullptr, nullptr), "EGL display failed");
  eglBindAPI(EGL_OPENGL_API);
  EGLint attrs[] = {EGL_SURFACE_TYPE,
                    EGL_PBUFFER_BIT,
                    EGL_RENDERABLE_TYPE,
                    EGL_OPENGL_BIT,
                    EGL_RED_SIZE,
                    8,
                    EGL_GREEN_SIZE,
                    8,
                    EGL_ALPHA_SIZE,
                    8,
                    EGL_BLUE_SIZE,
                    8,
                    EGL_DEPTH_SIZE,
                    24,
                    EGL_NONE};
  EGLConfig cfg;
  int count;
  check(eglChooseConfig(d, attrs, &cfg, 1, &count) && count, "choose config");
  EGLint size[] = {EGL_WIDTH, w, EGL_HEIGHT, h, EGL_NONE};
  auto surf = eglCreatePbufferSurface(d, cfg, size);
  auto ctx = eglCreateContext(d, cfg, EGL_NO_CONTEXT, nullptr);
  check(eglMakeCurrent(d, surf, surf, ctx), "context");
  cerr << glGetString(GL_RENDERER) << endl;
  GLuint p = glCreateProgram();
  glAttachShader(p, compile(GL_VERTEX_SHADER, "orbit.vert"));
  glAttachShader(p, compile(GL_FRAGMENT_SHADER, "orbit.frag"));
  glLinkProgram(p);
  GLint linked;
  glGetProgramiv(p, GL_LINK_STATUS, &linked);
  if (!linked) {
    char log[2048];
    glGetProgramInfoLog(p, sizeof(log), nullptr, log);
    cerr << log << endl;
    exit(1);
  }
  glUseProgram(p);
  GLuint vao;
  glGenVertexArrays(1, &vao);
  glBindVertexArray(vao);
  glViewport(0, 0, w, h);
  glEnable(GL_DEPTH_TEST);
  float bg = argc > 6 ? 0 : 1;
  glClearColor(bg, bg, bg, bg);
  vector<unsigned char> buf(w * h * 4);
  int t = glGetUniformLocation(p, "t");
  for (int f = start; f < frames; f += step) {
    glClear(GL_COLOR_BUFFER_BIT | GL_DEPTH_BUFFER_BIT);
    glUniform1f(t, 2.35 + f * 2 * M_PI / frames +
                       0.13 * sin(f * 4 * M_PI / frames));
    glDrawArraysInstanced(GL_TRIANGLE_STRIP, 0, 2 * (640 + 1), 160);
    glReadPixels(0, 0, w, h, GL_RGBA, GL_UNSIGNED_BYTE, buf.data());
    if (f % 30 == 0)
      cerr << f << " / " << frames << endl;
    if (fwrite(buf.data(), 1, buf.size(), stdout) != buf.size())
      return 1;
  }
}
