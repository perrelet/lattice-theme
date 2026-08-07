(function () {
    'use strict';

    var VERTEX = `
        attribute vec2 a_position;
        void main() {
            gl_Position = vec4(a_position, 0.0, 1.0);
        }
    `;

    var FRAGMENT = `
        precision mediump float;

        uniform float u_time;
        uniform vec2  u_resolution;

        vec2 tnh(vec2 x) {
            vec2 e = exp(clamp(2.0 * x, -20.0, 20.0));
            return (e - 1.0) / (e + 1.0);
        }

        void main() {
            vec2 v = u_resolution.xy;
            vec2 u = 0.2 * (2.0 * gl_FragCoord.xy - v) / v.y;

            vec4 z = vec4(1.0, 2.0, 3.0, 0.0);
            vec4 o = z;

            float a = 0.5;
            float t = u_time * 0.5;
            float fi = 0.0;

            for (int i = 0; i < 18; i++) {
                fi += 1.0;
                t += 1.0;
                a += 0.03;

                v = cos(t - 7.0 * u * pow(a, fi)) - 5.0 * u;

                vec4 mv = cos(fi + 0.02 * t - z.wxzw * 11.0);
                u *= mat2(mv);

                u += tnh(40.0 * dot(u, u) * cos(100.0 * u.yx + t)) / 200.0
                   + 0.2 * a * u
                   + vec2(cos(4.0 / exp(dot(o, o) / 100.0) + t) / 300.0);

                o += (1.0 + cos(z + t))
                   / length((1.0 + fi * dot(v, v))
                          * sin(1.5 * u / (0.5 - dot(u, u)) - 9.0 * u.yx + t));
            }

            o = 25.6 / (min(o, 13.0) + 164.0 / o)
              - dot(u, u) / 250.0;

            gl_FragColor = o;
        }
    `;

    function initShader(canvas) {
        var gl = canvas.getContext('webgl') || canvas.getContext('experimental-webgl');
        if (!gl) return null;

        function compile(type, source) {
            var shader = gl.createShader(type);
            gl.shaderSource(shader, source);
            gl.compileShader(shader);
            if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS)) {
                gl.deleteShader(shader);
                return null;
            }
            return shader;
        }

        var vs = compile(gl.VERTEX_SHADER, VERTEX);
        var fs = compile(gl.FRAGMENT_SHADER, FRAGMENT);
        if (!vs || !fs) return null;

        var program = gl.createProgram();
        gl.attachShader(program, vs);
        gl.attachShader(program, fs);
        gl.linkProgram(program);
        if (!gl.getProgramParameter(program, gl.LINK_STATUS)) return null;

        gl.useProgram(program);

        // Full-screen quad
        var buffer = gl.createBuffer();
        gl.bindBuffer(gl.ARRAY_BUFFER, buffer);
        gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([
            -1, -1,  1, -1,  -1, 1,
            -1,  1,  1, -1,   1, 1
        ]), gl.STATIC_DRAW);

        var aPosition = gl.getAttribLocation(program, 'a_position');
        gl.enableVertexAttribArray(aPosition);
        gl.vertexAttribPointer(aPosition, 2, gl.FLOAT, false, 0, 0);

        var uTime       = gl.getUniformLocation(program, 'u_time');
        var uResolution = gl.getUniformLocation(program, 'u_resolution');

        return {
            gl: gl,
            uTime: uTime,
            uResolution: uResolution
        };
    }

    function run() {
        var slug = (typeof latticeShader !== 'undefined') ? latticeShader.slug : 'lattice';
        var card = document.querySelector('.theme[data-slug="' + slug + '"]');
        if (!card) return;

        var screenshot = card.querySelector('.theme-screenshot');
        if (!screenshot) return;

        var canvas = document.createElement('canvas');
        screenshot.appendChild(canvas);

        var ctx = initShader(canvas);
        if (!ctx) {
            canvas.remove();
            return;
        }

        var gl = ctx.gl;

        function resize() {
            var rect = screenshot.getBoundingClientRect();
            var dpr  = Math.min(window.devicePixelRatio || 1, 2);
            canvas.width  = rect.width  * dpr;
            canvas.height = rect.height * dpr;
            gl.viewport(0, 0, canvas.width, canvas.height);
            gl.uniform2f(ctx.uResolution, canvas.width, canvas.height);
        }

        resize();

        if (typeof ResizeObserver !== 'undefined') {
            new ResizeObserver(resize).observe(screenshot);
        }

        var start = performance.now();

        function frame() {
            var elapsed = (performance.now() - start) / 1000;
            gl.uniform1f(ctx.uTime, elapsed);
            gl.drawArrays(gl.TRIANGLES, 0, 6);
            requestAnimationFrame(frame);
        }

        requestAnimationFrame(frame);
    }

    // WordPress renders theme cards client-side via JS templates.
    // Poll briefly for the card to appear in the DOM.
    var attempts = 0;
    function poll() {
        var slug = (typeof latticeShader !== 'undefined') ? latticeShader.slug : 'lattice';
        if (document.querySelector('.theme[data-slug="' + slug + '"]')) {
            run();
        } else if (attempts++ < 50) {
            requestAnimationFrame(poll);
        }
    }

    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', poll);
    } else {
        poll();
    }
})();
