p = "/data/data/com.termux/files/home/omni_aab/app/src/main/java/com/jutsu32/omni/MainActivity.java"
c = open(p).read()
c = c.replace("import com.google.mediapipe.tasks.genai.llminference.LlmInference;", "")
c = c.replace("private LlmInference localLlm = null;", "private Object localLlm = null;")
old_block = """LlmInference.LlmInferenceOptions options = LlmInference.LlmInferenceOptions.builder()
                        .setModelPath(modelFile.getAbsolutePath())
                        .setMaxTokens(512)
                        .setTemperature(0.4f)
                        .build();
                localLlm = LlmInference.createFromOptions(this, options);"""
new_block = """Class<?> optCls = Class.forName("com.google.mediapipe.tasks.genai.llminference.LlmInferenceOptions");
                Object bld = optCls.getMethod("builder").invoke(null);
                bld.getClass().getMethod("setModelPath", String.class).invoke(bld, modelFile.getAbsolutePath());
                bld.getClass().getMethod("setMaxTokens", int.class).invoke(bld, 512);
                bld.getClass().getMethod("setTemperature", float.class).invoke(bld, 0.4f);
                Object options = bld.getClass().getMethod("build").invoke(bld);
                Class<?> llmCls = Class.forName("com.google.mediapipe.tasks.genai.llminference.LlmInference");
                localLlm = llmCls.getMethod("createFromOptions", android.content.Context.class, optCls).invoke(null, this, options);"""
open(p, "w").write(c.replace(old_block, new_block))
print("PATCHED_OK")
